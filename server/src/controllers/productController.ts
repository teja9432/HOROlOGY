import { Request, Response } from 'express';
import { dataService } from '../config/dataService.js';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { brand, movement, caseMaterial, minPrice, maxPrice, search, sort } = req.query;

    const filters = {
      brand: brand ? String(brand) : undefined,
      movement: movement ? String(movement) : undefined,
      caseMaterial: caseMaterial ? String(caseMaterial) : undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      search: search ? String(search) : undefined,
      sort: sort ? String(sort) : undefined,
    };

    const products = await dataService.getProducts(filters);
    res.json(products);
  } catch (err: any) {
    console.error('Error fetching products:', err);
    res.status(500).json({ message: 'Server error retrieving products list' });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await dataService.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err: any) {
    console.error('Error fetching product by id:', err);
    res.status(500).json({ message: 'Server error retrieving product detail' });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, brand, description, price, imageUrl, movement, caseMaterial, stock, specs, sku } = req.body;

    if (!name || !brand || !price || !imageUrl || !movement || !caseMaterial || !sku) {
      return res.status(400).json({ message: 'Please provide all required product fields' });
    }

    const newProduct = await dataService.createProduct({
      name,
      brand,
      description,
      price: Number(price),
      imageUrl,
      movement,
      caseMaterial,
      stock: Number(stock || 0),
      specs: specs || { waterResistance: '50m', diameter: '40mm', powerReserve: '40h' },
      sku,
    });

    res.status(201).json(newProduct);
  } catch (err: any) {
    console.error('Error creating product:', err);
    res.status(500).json({ message: 'Server error creating product record' });
  }
};
