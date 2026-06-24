import { isMongoConnected } from './db.js';
import { Product, IProduct } from '../models/Product.js';
import { User, IUser } from '../models/User.js';
import { Order, IOrder } from '../models/Order.js';
import { fileDb, ProductData, UserData, OrderData } from './fileDb.js';

export interface ProductFilters {
  brand?: string;
  movement?: string;
  caseMaterial?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sort?: string;
}

export const dataService = {
  // Products
  async getProducts(filters: ProductFilters) {
    if (isMongoConnected) {
      const query: any = {};

      if (filters.brand) {
        query.brand = { $in: filters.brand.split(',') };
      }
      if (filters.movement) {
        query.movement = { $in: filters.movement.split(',') };
      }
      if (filters.caseMaterial) {
        query.caseMaterial = { $in: filters.caseMaterial.split(',') };
      }
      if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
        query.price = {};
        if (filters.minPrice !== undefined) query.price.$gte = filters.minPrice;
        if (filters.maxPrice !== undefined) query.price.$lte = filters.maxPrice;
      }
      if (filters.search) {
        query.$or = [
          { name: { $regex: filters.search, $options: 'i' } },
          { brand: { $regex: filters.search, $options: 'i' } },
          { description: { $regex: filters.search, $options: 'i' } },
        ];
      }

      let queryChain = Product.find(query);

      if (filters.sort) {
        if (filters.sort === 'price_asc') {
          queryChain = queryChain.sort({ price: 1 });
        } else if (filters.sort === 'price_desc') {
          queryChain = queryChain.sort({ price: -1 });
        } else if (filters.sort === 'newest') {
          queryChain = queryChain.sort({ createdAt: -1 });
        }
      }

      return await queryChain.exec();
    } else {
      let list = fileDb.getProducts();

      if (filters.brand) {
        const brands = filters.brand.split(',');
        list = list.filter((p) => brands.includes(p.brand));
      }
      if (filters.movement) {
        const movements = filters.movement.split(',');
        list = list.filter((p) => movements.includes(p.movement));
      }
      if (filters.caseMaterial) {
        const materials = filters.caseMaterial.split(',');
        list = list.filter((p) => materials.includes(p.caseMaterial));
      }
      if (filters.minPrice !== undefined) {
        list = list.filter((p) => p.price >= (filters.minPrice ?? 0));
      }
      if (filters.maxPrice !== undefined) {
        list = list.filter((p) => p.price <= (filters.maxPrice ?? Infinity));
      }
      if (filters.search) {
        const term = filters.search.toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(term) ||
            p.brand.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term)
        );
      }

      if (filters.sort) {
        if (filters.sort === 'price_asc') {
          list = [...list].sort((a, b) => a.price - b.price);
        } else if (filters.sort === 'price_desc') {
          list = [...list].sort((a, b) => b.price - a.price);
        } else if (filters.sort === 'newest') {
          list = [...list].sort(
            (a, b) =>
              new Date(b.createdAt || '').getTime() -
              new Date(a.createdAt || '').getTime()
          );
        }
      }

      return list;
    }
  },

  async getProductById(id: string) {
    if (isMongoConnected) {
      return await Product.findById(id).exec();
    } else {
      const product = fileDb.getProducts().find((p) => p._id === id);
      return product || null;
    }
  },

  async createProduct(productData: Omit<IProduct, 'createdAt'>) {
    if (isMongoConnected) {
      const product = new Product(productData);
      return await product.save();
    } else {
      return fileDb.addProduct(productData);
    }
  },

  async seedProducts(productsArray: IProduct[]) {
    if (isMongoConnected) {
      // Clear and insert
      await Product.deleteMany({});
      return await Product.insertMany(productsArray);
    } else {
      const seeded: ProductData[] = productsArray.map((p, index) => ({
        ...p,
        _id: `prod_${index + 1}`,
        createdAt: new Date().toISOString(),
      }));
      fileDb.saveProducts(seeded);
      return seeded;
    }
  },

  // Users
  async getUserByEmail(email: string) {
    if (isMongoConnected) {
      return await User.findOne({ email }).exec();
    } else {
      const user = fileDb.getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (user) {
        // Return object mirroring mongoose structure
        return {
          _id: user._id,
          name: user.name,
          email: user.email,
          passwordHash: user.passwordHash,
          role: user.role,
        };
      }
      return null;
    }
  },

  async getUserById(id: string) {
    if (isMongoConnected) {
      return await User.findById(id).exec();
    } else {
      const user = fileDb.getUsers().find((u) => u._id === id);
      if (user) {
        return {
          _id: user._id,
          name: user.name,
          email: user.email,
          passwordHash: user.passwordHash,
          role: user.role,
        };
      }
      return null;
    }
  },

  async createUser(userData: { name: string; email: string; passwordHash: string; role: string }) {
    if (isMongoConnected) {
      const user = new User(userData);
      return await user.save();
    } else {
      return fileDb.addUser(userData);
    }
  },

  // Orders
  async createOrder(orderData: any) {
    if (isMongoConnected) {
      // Decrease stock levels atomically for each item purchased first
      for (const item of orderData.items) {
        const updatedProduct = await Product.findOneAndUpdate(
          { _id: item.product, stock: { $gte: item.quantity } },
          { $inc: { stock: -item.quantity } },
          { new: true }
        ).exec();
        
        if (!updatedProduct) {
          throw new Error(`Insufficient stock for product ${item.name || item.product}.`);
        }
      }
      const order = new Order(orderData);
      return await order.save();
    } else {
      // Decrease local stock levels atomically
      const products = fileDb.getProducts();
      for (const item of orderData.items) {
        const pIndex = products.findIndex((p) => p._id === item.product);
        if (pIndex === -1 || products[pIndex].stock < item.quantity) {
          throw new Error(`Insufficient stock for product ${item.name || item.product}.`);
        }
        products[pIndex].stock -= item.quantity;
      }
      fileDb.saveProducts(products);
      return fileDb.addOrder(orderData);
    }
  },

  async getOrdersByUserId(userId: string) {
    if (isMongoConnected) {
      return await Order.find({ user: userId }).sort({ createdAt: -1 }).exec();
    } else {
      return fileDb
        .getOrders()
        .filter((o) => o.user === userId)
        .sort((a, b) => new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime());
    }
  },

  async getAllOrders() {
    if (isMongoConnected) {
      return await Order.find({}).sort({ createdAt: -1 }).exec();
    } else {
      return fileDb.getOrders().sort((a, b) => new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime());
    }
  },
};
