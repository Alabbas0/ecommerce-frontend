// src/data/products.js

export const products = [
  {
    id: 1,
    name: "MSI Katana A15 AI B8V",
    description: "Gaming laptop with AMD Ryzen 9 and RTX 4070.",
    price: 1299.99,
    stockQuantity: 5,
    category: "Laptops",
    image: "https://placehold.co/400x400?text=MSI+Katana",
    isActive: true
  },
  {
    id: 2,
    name: "Wireless ANC Headphones",
    description: "High-quality wireless headphones with active noise cancellation.",
    price: 149.50,
    stockQuantity: 12,
    category: "Audio",
    image: "https://placehold.co/400x400?text=Headphones",
    isActive: true
  },
  {
    id: 3,
    name: "Wired IEM Earbuds",
    description: "Low-latency in-ear monitors perfect for gaming.",
    price: 45.00,
    stockQuantity: 0, // Out of stock edge case
    category: "Audio",
    image: "https://placehold.co/400x400?text=IEMs",
    isActive: true
  },
  {
    id: 4,
    name: "Kingston A2000 1TB NVMe SSD",
    description: "Fast internal solid state drive for laptops and desktops.",
    price: 65.99,
    stockQuantity: 8,
    category: "Components",
    image: "https://placehold.co/400x400?text=1TB+SSD",
    isActive: true
  },
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    description: "Swedish layout mechanical keyboard with linear switches.",
    price: 89.99,
    stockQuantity: 2, // Low stock edge case
    category: "Accessories",
    image: "https://placehold.co/400x400?text=Keyboard",
    isActive: true
  }
];