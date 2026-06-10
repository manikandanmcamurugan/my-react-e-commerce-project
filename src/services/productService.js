import api from './api';
import modern_headphone from '../images/modern_headphones.png';
import lampd from '../images/table lamp.jpg';
import backpack from '../images/backpack.png';
import tshirt from '../images/tshirt.png';
import mensJacket from '../images/mens_jacket.png';
import iphone from '../images/Apple debuts its $799 iPhone 13 including new PINK color option.jpg';
import iron from '../images/Faber Dry Iron (1000W) FDI-108.jpg';
// Overrides for FakeStore API images. Add the product id and the image you want.
const API_IMAGE_OVERRIDES = {
  1: backpack,
  2: tshirt,
  3: mensJacket,
  4: lampd,
  5: iron, // <--- Added product 5!
};

// Dummy data for products
const DUMMY_PRODUCTS = [
  {
    "id": 1,
    "name": "Pro Laptop 15\"",
    "price": 1299.99,
    "category": "Electronics",
    "image": "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Pro Laptop 15\" perfect for your needs. High quality material and great design.",
    "rating": 4.1,
    "reviews": 55,
    "isFeatured": true,
    "isNewArrival": true,
    "isBestSeller": true
  },
  {
    "id": 2,
    "name": "Wireless Headphones",
    "price": 149.99,
    "category": "Electronics",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Wireless Headphones perfect for your needs. High quality material and great design.",
    "rating": 4.2,
    "reviews": 60,
    "isFeatured": true,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 3,
    "name": "Smart Watch Series 5",
    "price": 299.99,
    "category": "Electronics",
    "image": "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Smart Watch Series 5 perfect for your needs. High quality material and great design.",
    "rating": 4.3,
    "reviews": 65,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 4,
    "name": "4K Action Camera",
    "price": 249.0,
    "category": "Electronics",
    "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
    "description": "Premium 4K Action Camera perfect for your needs. High quality material and great design.",
    "rating": 4.4,
    "reviews": 70,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": true
  },
  {
    "id": 5,
    "name": "Bluetooth Speaker",
    "price": 79.99,
    "category": "Electronics",
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Bluetooth Speaker perfect for your needs. High quality material and great design.",
    "rating": 4.5,
    "reviews": 75,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 6,
    "name": "Tablet 10.5\"",
    "price": 499.99,
    "category": "Electronics",
    "image": "https://images.unsplash.com/photo-1588508065123-287b28e01397?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Tablet 10.5\" perfect for your needs. High quality material and great design.",
    "rating": 4.6,
    "reviews": 80,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 7,
    "name": "Air Max Running Shoes",
    "price": 129.99,
    "category": "Footwear",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Air Max Running Shoes perfect for your needs. High quality material and great design.",
    "rating": 4.7,
    "reviews": 85,
    "isFeatured": true,
    "isNewArrival": true,
    "isBestSeller": true
  },
  {
    "id": 8,
    "name": "Classic White Sneakers",
    "price": 59.99,
    "category": "Footwear",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Classic White Sneakers perfect for your needs. High quality material and great design.",
    "rating": 4.8,
    "reviews": 90,
    "isFeatured": true,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 9,
    "name": "Leather Formal Shoes",
    "price": 89.99,
    "category": "Footwear",
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Leather Formal Shoes perfect for your needs. High quality material and great design.",
    "rating": 4.9,
    "reviews": 95,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 10,
    "name": "Outdoor Trekking Boots",
    "price": 149.99,
    "category": "Footwear",
    "image": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Outdoor Trekking Boots perfect for your needs. High quality material and great design.",
    "rating": 4.0,
    "reviews": 100,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": true
  },
  {
    "id": 11,
    "name": "Casual Slip-On Loafers",
    "price": 49.99,
    "category": "Footwear",
    "image": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Casual Slip-On Loafers perfect for your needs. High quality material and great design.",
    "rating": 4.1,
    "reviews": 105,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 12,
    "name": "Running Spikes",
    "price": 109.99,
    "category": "Footwear",
    "image": "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Running Spikes perfect for your needs. High quality material and great design.",
    "rating": 4.2,
    "reviews": 110,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 13,
    "name": "Cotton T-Shirt",
    "price": 24.99,
    "category": "Apparel",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Cotton T-Shirt perfect for your needs. High quality material and great design.",
    "rating": 4.3,
    "reviews": 115,
    "isFeatured": true,
    "isNewArrival": true,
    "isBestSeller": true
  },
  {
    "id": 14,
    "name": "Denim Jacket",
    "price": 69.99,
    "category": "Apparel",
    "image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Denim Jacket perfect for your needs. High quality material and great design.",
    "rating": 4.4,
    "reviews": 120,
    "isFeatured": true,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 15,
    "name": "Casual Hoodie",
    "price": 45.99,
    "category": "Apparel",
    "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Casual Hoodie perfect for your needs. High quality material and great design.",
    "rating": 4.5,
    "reviews": 125,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 16,
    "name": "Slim Fit Jeans",
    "price": 54.99,
    "category": "Apparel",
    "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Slim Fit Jeans perfect for your needs. High quality material and great design.",
    "rating": 4.6,
    "reviews": 130,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": true
  },
  {
    "id": 17,
    "name": "Formal Business Shirt",
    "price": 39.99,
    "category": "Apparel",
    "image": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Formal Business Shirt perfect for your needs. High quality material and great design.",
    "rating": 4.7,
    "reviews": 135,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 18,
    "name": "Summer Dress",
    "price": 49.99,
    "category": "Apparel",
    "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Summer Dress perfect for your needs. High quality material and great design.",
    "rating": 4.8,
    "reviews": 140,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 19,
    "name": "Aviator Sunglasses",
    "price": 54.99,
    "category": "Accessories",
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Aviator Sunglasses perfect for your needs. High quality material and great design.",
    "rating": 4.9,
    "reviews": 145,
    "isFeatured": true,
    "isNewArrival": true,
    "isBestSeller": true
  },
  {
    "id": 20,
    "name": "Leather Wallet",
    "price": 34.99,
    "category": "Accessories",
    "image": "https://images.unsplash.com/photo-1523293111619-2165c56d7870?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Leather Wallet perfect for your needs. High quality material and great design.",
    "rating": 4.0,
    "reviews": 150,
    "isFeatured": true,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 21,
    "name": "Canvas Backpack",
    "price": 49.99,
    "category": "Accessories",
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Canvas Backpack perfect for your needs. High quality material and great design.",
    "rating": 4.1,
    "reviews": 155,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 22,
    "name": "Silver Necklace",
    "price": 79.99,
    "category": "Accessories",
    "image": "https://images.unsplash.com/photo-1599643478524-fb5244509935?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Silver Necklace perfect for your needs. High quality material and great design.",
    "rating": 4.2,
    "reviews": 160,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": true
  },
  {
    "id": 23,
    "name": "Automatic Watch",
    "price": 199.99,
    "category": "Accessories",
    "image": "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Automatic Watch perfect for your needs. High quality material and great design.",
    "rating": 4.3,
    "reviews": 165,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 24,
    "name": "Leather Belt",
    "price": 29.99,
    "category": "Accessories",
    "image": "https://images.unsplash.com/photo-1576053139778-7e32f5efa3e8?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Leather Belt perfect for your needs. High quality material and great design.",
    "rating": 4.4,
    "reviews": 170,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 25,
    "name": "Minimalist Desk Lamp",
    "price": 39.99,
    "category": "Home Decor",
    "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Minimalist Desk Lamp perfect for your needs. High quality material and great design.",
    "rating": 4.5,
    "reviews": 175,
    "isFeatured": true,
    "isNewArrival": true,
    "isBestSeller": true
  },
  {
    "id": 26,
    "name": "Ceramic Planter",
    "price": 24.5,
    "category": "Home Decor",
    "image": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Ceramic Planter perfect for your needs. High quality material and great design.",
    "rating": 4.6,
    "reviews": 180,
    "isFeatured": true,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 27,
    "name": "Modern Wall Art",
    "price": 89.99,
    "category": "Home Decor",
    "image": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Modern Wall Art perfect for your needs. High quality material and great design.",
    "rating": 4.7,
    "reviews": 185,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 28,
    "name": "Throw Pillow Set",
    "price": 29.99,
    "category": "Home Decor",
    "image": "https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Throw Pillow Set perfect for your needs. High quality material and great design.",
    "rating": 4.8,
    "reviews": 190,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": true
  },
  {
    "id": 29,
    "name": "Aromatic Candle",
    "price": 19.99,
    "category": "Home Decor",
    "image": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Aromatic Candle perfect for your needs. High quality material and great design.",
    "rating": 4.9,
    "reviews": 195,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 30,
    "name": "Wooden Bookshelf",
    "price": 149.99,
    "category": "Home Decor",
    "image": "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Wooden Bookshelf perfect for your needs. High quality material and great design.",
    "rating": 4.0,
    "reviews": 200,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 31,
    "name": "Dinosaur Print T-Shirt",
    "price": 18.5,
    "category": "kid's fashion",
    "image": "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Dinosaur Print T-Shirt perfect for your needs. High quality material and great design.",
    "rating": 4.1,
    "reviews": 205,
    "isFeatured": true,
    "isNewArrival": true,
    "isBestSeller": true
  },
  {
    "id": 32,
    "name": "Girls Floral Dress",
    "price": 24.99,
    "category": "kid's fashion",
    "image": "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Girls Floral Dress perfect for your needs. High quality material and great design.",
    "rating": 4.2,
    "reviews": 210,
    "isFeatured": true,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 33,
    "name": "Kids Denim Overalls",
    "price": 34.99,
    "category": "kid's fashion",
    "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Kids Denim Overalls perfect for your needs. High quality material and great design.",
    "rating": 4.3,
    "reviews": 215,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 34,
    "name": "Boy Cotton Shorts",
    "price": 15.99,
    "category": "kid's fashion",
    "image": "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Boy Cotton Shorts perfect for your needs. High quality material and great design.",
    "rating": 4.4,
    "reviews": 220,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": true
  },
  {
    "id": 35,
    "name": "Toddler Winter Coat",
    "price": 49.99,
    "category": "kid's fashion",
    "image": "https://images.unsplash.com/photo-1519238263530-99abad67b86e?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Toddler Winter Coat perfect for your needs. High quality material and great design.",
    "rating": 4.5,
    "reviews": 225,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 36,
    "name": "Kids Sneakers",
    "price": 39.99,
    "category": "kid's fashion",
    "image": "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Kids Sneakers perfect for your needs. High quality material and great design.",
    "rating": 4.6,
    "reviews": 230,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 37,
    "name": "Smart Dumbbell Set",
    "price": 89.99,
    "category": "sports & fitness",
    "image": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Smart Dumbbell Set perfect for your needs. High quality material and great design.",
    "rating": 4.7,
    "reviews": 235,
    "isFeatured": true,
    "isNewArrival": true,
    "isBestSeller": true
  },
  {
    "id": 38,
    "name": "Yoga Mat Pro",
    "price": 29.99,
    "category": "sports & fitness",
    "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Yoga Mat Pro perfect for your needs. High quality material and great design.",
    "rating": 4.8,
    "reviews": 240,
    "isFeatured": true,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 39,
    "name": "Resistance Bands",
    "price": 19.99,
    "category": "sports & fitness",
    "image": "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Resistance Bands perfect for your needs. High quality material and great design.",
    "rating": 4.9,
    "reviews": 245,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 40,
    "name": "Protein Shaker Bottle",
    "price": 12.99,
    "category": "sports & fitness",
    "image": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Protein Shaker Bottle perfect for your needs. High quality material and great design.",
    "rating": 4.0,
    "reviews": 250,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": true
  },
  {
    "id": 41,
    "name": "Kettlebell 15kg",
    "price": 45.99,
    "category": "sports & fitness",
    "image": "https://images.unsplash.com/photo-1593079831268-3381b0c0239b?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Kettlebell 15kg perfect for your needs. High quality material and great design.",
    "rating": 4.1,
    "reviews": 255,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 42,
    "name": "Jump Rope",
    "price": 14.99,
    "category": "sports & fitness",
    "image": "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Jump Rope perfect for your needs. High quality material and great design.",
    "rating": 4.2,
    "reviews": 260,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 43,
    "name": "Electric Scooter Pro",
    "price": 349.99,
    "category": "vehicles",
    "image": "https://images.unsplash.com/photo-1593950315186-76a92975b60c?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Electric Scooter Pro perfect for your needs. High quality material and great design.",
    "rating": 4.3,
    "reviews": 265,
    "isFeatured": true,
    "isNewArrival": true,
    "isBestSeller": true
  },
  {
    "id": 44,
    "name": "Mountain Bike",
    "price": 499.99,
    "category": "vehicles",
    "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Mountain Bike perfect for your needs. High quality material and great design.",
    "rating": 4.4,
    "reviews": 270,
    "isFeatured": true,
    "isNewArrival": false,
    "isBestSeller": false
  },
  {
    "id": 45,
    "name": "Classic Skateboard",
    "price": 69.99,
    "category": "vehicles",
    "image": "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Classic Skateboard perfect for your needs. High quality material and great design.",
    "rating": 4.5,
    "reviews": 275,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 46,
    "name": "Roller Skates",
    "price": 89.99,
    "category": "vehicles",
    "image": "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Roller Skates perfect for your needs. High quality material and great design.",
    "rating": 4.6,
    "reviews": 280,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": true
  },
  {
    "id": 47,
    "name": "City Commuter Bike",
    "price": 399.99,
    "category": "vehicles",
    "image": "https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?auto=format&fit=crop&w=800&q=80",
    "description": "Premium City Commuter Bike perfect for your needs. High quality material and great design.",
    "rating": 4.7,
    "reviews": 285,
    "isFeatured": false,
    "isNewArrival": true,
    "isBestSeller": false
  },
  {
    "id": 48,
    "name": "Hoverboard",
    "price": 199.99,
    "category": "vehicles",
    "image": "https://images.unsplash.com/photo-1563720225384-986167c1e3dc?auto=format&fit=crop&w=800&q=80",
    "description": "Premium Hoverboard perfect for your needs. High quality material and great design.",
    "rating": 4.8,
    "reviews": 290,
    "isFeatured": false,
    "isNewArrival": false,
    "isBestSeller": false
  }
];

const DUMMY_CATEGORIES = ['All', 'Electronics', 'Footwear', 'Apparel', 'Accessories', 'Home Decor', "kid's fashion", "sports & fitness", "vehicles"];

const productService = {
  getProducts: async () => {
    try {
      const response = await api.get('/products');
      // Map FakeStoreAPI data
      const apiProducts = response.data.map(p => {
        const customImage = API_IMAGE_OVERRIDES[p.id] || p.image;
        return {
          id: p.id,
          name: p.title,
          price: p.price,
          category: p.category,
          image: customImage,
          images: [customImage, customImage, customImage, customImage], // Mock gallery
        description: p.description,
        rating: p.rating.rate,
        reviews: p.rating.count,
        isFeatured: p.id <= 4,
        isNewArrival: p.id % 3 === 0,
          isBestSeller: p.rating.rate > 4.5,
        };
      });

      // Map Mock products (offset IDs to avoid collision)
      const mockProducts = DUMMY_PRODUCTS.map(p => ({
        ...p,
        id: p.id + 100, // Offset IDs
        images: [p.image, p.image, p.image] // Mock gallery
      }));

      return { data: [...apiProducts, ...mockProducts] };
    } catch (error) {
      console.error("Error fetching products:", error);
      // Fallback to dummy data if API fails
      return { data: DUMMY_PRODUCTS };
    }
  },
  searchProducts: async (query) => {
    try {
      // Simulate API delay for loading state
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const allProductsRes = await productService.getProducts();
      const allProducts = allProductsRes.data;
      
      if (!query || query.trim() === '') {
        return { data: [] };
      }
      
      const lowerQuery = query.toLowerCase();
      const filtered = allProducts.filter(p => 
        p.name.toLowerCase().includes(lowerQuery) || 
        p.category.toLowerCase().includes(lowerQuery)
      );
      
      // Limit to 5 suggestions to keep the dropdown clean
      return { data: filtered.slice(0, 5) };
    } catch (error) {
      console.error("Error searching products:", error);
      return { data: [] };
    }
  },
  getProductById: async (id) => {
    try {
      const numericId = parseInt(id);
      if (numericId > 100) {
        const product = DUMMY_PRODUCTS.find(p => p.id === numericId - 100);
        return { data: product };
      }

      const response = await api.get(`/products/${id}`);
      const p = response.data;
      const customImage = API_IMAGE_OVERRIDES[p.id] || p.image;
      return {
        data: {
          id: p.id,
          name: p.title,
          price: p.price,
          category: p.category,
          image: customImage,
          images: [customImage, customImage, customImage, customImage], // Mock gallery
          description: p.description,
          rating: p.rating.rate,
          reviews: p.rating.count,
          isFeatured: p.id <= 5,
          isNewArrival: p.id % 3 === 0,
          isBestSeller: p.rating.rate > 4.5,
        }
      };
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      // Fallback search in dummy data
      const product = DUMMY_PRODUCTS.find(p => p.id === parseInt(id));
      return { data: product };
    }
  },
  getCategories: async () => {
    try {
      const response = await api.get('/products/categories');
      const apiCats = response.data;
      const combinedCats = new Set(['All', ...apiCats, ...DUMMY_CATEGORIES]);
      return { data: Array.from(combinedCats) };
    } catch (error) {
      console.error("Error fetching categories:", error);
      return { data: DUMMY_CATEGORIES };
    }
  },
};

export default productService;
