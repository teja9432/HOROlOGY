import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

export interface ProductData {
  _id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  imageUrl: string;
  movement: string;
  caseMaterial: string;
  stock: number;
  specs: {
    waterResistance: string;
    diameter: string;
    powerReserve: string;
  };
  sku: string;
  createdAt?: string;
}

export interface UserData {
  _id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  createdAt?: string;
}

export interface OrderItem {
  product: string; // Product ID
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface OrderData {
  _id: string;
  user: string; // User ID
  items: OrderItem[];
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  totalAmount: number;
  status: string; // 'Pending' | 'Paid' | 'Shipped' | 'Cancelled'
  paymentMethod: string;
  createdAt?: string;
}

interface Schema {
  products: ProductData[];
  users: UserData[];
  orders: OrderData[];
}

class FileDatabase {
  private schema: Schema = { products: [], users: [], orders: [] };

  constructor() {
    this.init();
  }

  private init() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      this.save();
    } else {
      this.load();
    }
  }

  private load() {
    try {
      const content = fs.readFileSync(DB_FILE, 'utf-8');
      this.schema = JSON.parse(content);
      // Ensure all arrays are present
      this.schema.products = this.schema.products || [];
      this.schema.users = this.schema.users || [];
      this.schema.orders = this.schema.orders || [];
    } catch (e) {
      console.error('Failed to load local DB file, starting clean.', e);
      this.schema = { products: [], users: [], orders: [] };
      this.save();
    }
  }

  private save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.schema, null, 2), 'utf-8');
    } catch (e) {
      console.error('Failed to save to local DB file.', e);
    }
  }

  // Products
  getProducts(): ProductData[] {
    this.load();
    return this.schema.products;
  }

  saveProducts(products: ProductData[]) {
    this.load();
    this.schema.products = products;
    this.save();
  }

  addProduct(product: Omit<ProductData, '_id'>): ProductData {
    this.load();
    const newProduct: ProductData = {
      ...product,
      _id: Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString(),
    };
    this.schema.products.push(newProduct);
    this.save();
    return newProduct;
  }

  // Users
  getUsers(): UserData[] {
    this.load();
    return this.schema.users;
  }

  addUser(user: Omit<UserData, '_id'>): UserData {
    this.load();
    const newUser: UserData = {
      ...user,
      _id: Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString(),
    };
    this.schema.users.push(newUser);
    this.save();
    return newUser;
  }

  // Orders
  getOrders(): OrderData[] {
    this.load();
    return this.schema.orders;
  }

  addOrder(order: Omit<OrderData, '_id'>): OrderData {
    this.load();
    const newOrder: OrderData = {
      ...order,
      _id: 'ord_' + Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString(),
    };
    this.schema.orders.push(newOrder);
    this.save();
    return newOrder;
  }
}

export const fileDb = new FileDatabase();
