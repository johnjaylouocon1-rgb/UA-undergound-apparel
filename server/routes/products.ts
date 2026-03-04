import { RequestHandler } from "express";

export const products = [
  {
    id: '1',
    name: 'Cyberpunk Oversized Hoodie',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1200',
    category: 'Hoodies',
    description: 'Heavyweight oversized hoodie with futuristic reflective prints. Designed for the urban dweller who needs comfort and style. Features a spacious kangaroo pocket and adjustable drawstrings with metal tips.',
    stock: 12,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '2',
    name: 'Techwear Utility Joggers',
    price: 120.00,
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1200',
    category: 'Pants',
    description: 'Multi-pocket tactical joggers with water-resistant finish. Perfect for all-day urban exploration. Features reinforced stitching and adjustable ankle cuffs.',
    stock: 5,
    sizes: ['30', '32', '34', '36']
  },
  {
    id: '3',
    name: 'Neon Night Graphic Tee',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=1200',
    category: 'T-Shirts',
    description: 'Premium cotton tee with high-definition neon graphic print. Pre-shrunk for the perfect fit from the first wear.',
    stock: 24,
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: '4',
    name: 'Urban Explorer Bomber Jacket',
    price: 160.00,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1200',
    category: 'Jackets',
    description: 'Classic bomber silhouette with an underground twist. Lightweight insulation and wind-resistant outer shell. Features internal pockets for your essentials.',
    stock: 8,
    sizes: ['M', 'L', 'XL']
  },
  {
    id: '5',
    name: 'Midnight Black Beanie',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200',
    category: 'Accessories',
    description: 'Essential ribbed knit beanie for the colder nights. Features a subtle woven UA logo on the cuff. One size fits all.',
    stock: 45,
    sizes: ['One Size']
  }
];

export const getProducts: RequestHandler = (req, res) => {
  res.json(products);
};

export const getProductById: RequestHandler = (req, res) => {
  const { id } = req.params;
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
};
