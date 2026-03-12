const mongoose = require('mongoose');
const dotenv   = require('dotenv');
const bcrypt   = require('bcryptjs');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/grocery_store';

const productSchema = new mongoose.Schema({
  name:          String,
  description:   String,
  price:         Number,
  discountPrice: { type: Number, default: 0 },
  category:      String,
  stock:         Number,
  unit:          String,
  brand:         String,
  isOrganic:     Boolean,
  isFeatured:    Boolean,
  images:        Array,
  rating:        { type: Number, default: 0 },
  numReviews:    { type: Number, default: 0 },
}, { timestamps: true });

const userSchema = new mongoose.Schema({
  name:     String,
  email:    { type: String, unique: true },
  password: String,
  role:     { type: String, default: 'user' },
  phone:    { type: String, default: '' },
  address:  { type: Object, default: {} },
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
const User    = mongoose.models.User    || mongoose.model('User',    userSchema);

const products = [
  {
    name: "Organic Bananas",
    description: "Sweet ripe organic bananas, rich in potassium. Great for energy and naturally sweet.",
    price: 49, discountPrice: 39,
    category: "Fruits", stock: 100, unit: "dozen", brand: "FarmFresh",
    isOrganic: true, isFeatured: true,
    images: ["https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400"],
    rating: 4.5, numReviews: 23
  },
  {
    name: "Whole Milk 1L",
    description: "Fresh full-cream whole milk from grass-fed cows. High in calcium and protein.",
    price: 68, discountPrice: 0,
    category: "Dairy", stock: 50, unit: "liter", brand: "DairyBest",
    isOrganic: false, isFeatured: true,
    images: ["https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400"],
    rating: 4.2, numReviews: 15
  },
  {
    name: "Sourdough Bread",
    description: "Artisan sourdough loaf baked daily with traditional 72-hour fermentation.",
    price: 120, discountPrice: 99,
    category: "Bakery", stock: 20, unit: "piece", brand: "BakersDelight",
    isOrganic: false, isFeatured: true,
    images: ["https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=400"],
    rating: 4.8, numReviews: 41
  },
  {
    name: "Free Range Eggs",
    description: "Farm-fresh free range eggs from happy hens. Rich in protein and omega-3.",
    price: 89, discountPrice: 0,
    category: "Dairy", stock: 80, unit: "dozen", brand: "HappyHen",
    isOrganic: true, isFeatured: false,
    images: ["https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400"],
    rating: 4.6, numReviews: 33
  },
  {
    name: "Baby Spinach 250g",
    description: "Tender baby spinach leaves, perfect for salads and smoothies. Packed with iron.",
    price: 35, discountPrice: 29,
    category: "Vegetables", stock: 60, unit: "pack", brand: "GreenLeaf",
    isOrganic: true, isFeatured: false,
    images: ["https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400"],
    rating: 4.3, numReviews: 18
  },
  {
    name: "Cherry Tomatoes",
    description: "Juicy cherry tomatoes bursting with flavor. Perfect for salads and cooking.",
    price: 55, discountPrice: 0,
    category: "Vegetables", stock: 45, unit: "500g", brand: "VeggiePro",
    isOrganic: false, isFeatured: true,
    images: ["https://images.unsplash.com/photo-1546094096-0df4bcabd337?w=400"],
    rating: 4.1, numReviews: 12
  },
  {
    name: "Greek Yogurt 400g",
    description: "Thick creamy Greek yogurt loaded with probiotics and protein.",
    price: 95, discountPrice: 80,
    category: "Dairy", stock: 35, unit: "400g", brand: "MediterMilk",
    isOrganic: false, isFeatured: false,
    images: ["https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400"],
    rating: 4.7, numReviews: 27
  },
  {
    name: "Alphonso Mangoes",
    description: "Premium Alphonso mangoes from Ratnagiri. The king of mangoes!",
    price: 299, discountPrice: 249,
    category: "Fruits", stock: 25, unit: "dozen", brand: "KonkanFarms",
    isOrganic: false, isFeatured: true,
    images: ["https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400"],
    rating: 4.9, numReviews: 56
  },
  {
    name: "Basmati Rice 5kg",
    description: "Long-grain premium basmati rice with beautiful aroma. Aged 2 years.",
    price: 450, discountPrice: 399,
    category: "Grains", stock: 40, unit: "5kg", brand: "RiceKing",
    isOrganic: false, isFeatured: false,
    images: ["https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400"],
    rating: 4.4, numReviews: 22
  },
  {
    name: "Coconut Oil 500ml",
    description: "Cold-pressed virgin coconut oil. Perfect for cooking and skincare.",
    price: 280, discountPrice: 0,
    category: "Oils", stock: 30, unit: "500ml", brand: "CocoNature",
    isOrganic: true, isFeatured: false,
    images: ["https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=400"],
    rating: 4.6, numReviews: 19
  },
  {
    name: "Red Apples 1kg",
    description: "Crisp sweet red apples. Rich in fiber and antioxidants.",
    price: 120, discountPrice: 99,
    category: "Fruits", stock: 55, unit: "1kg", brand: "AppleOrchard",
    isOrganic: false, isFeatured: false,
    images: ["https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400"],
    rating: 4.2, numReviews: 14
  },
  {
    name: "Broccoli",
    description: "Fresh green broccoli. A superfood packed with vitamins C and K.",
    price: 65, discountPrice: 0,
    category: "Vegetables", stock: 40, unit: "piece", brand: "GreenVeg",
    isOrganic: true, isFeatured: false,
    images: ["https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400"],
    rating: 4.0, numReviews: 9
  },
  {
    name: "Tomato",
    description: "Fresh red tomatoes perfect for salads and cooking.",
    price: 40,
    discountPrice: 35,
    category: "Vegetables",
    stock: 70,
    unit: "kg",
    brand: "GreenVeg",
    isOrganic: false,
    isFeatured: false,
    images: ["https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400"],
    rating: 4.2,
    numReviews: 10
  },

  

  {
    name: "Potato",
    description: "Farm fresh potatoes perfect for daily cooking.",
    price: 30,
    discountPrice: 25,
    category: "Vegetables",
    stock: 100,
    unit: "kg",
    brand: "GreenVeg",
    isOrganic: false,
    isFeatured: false,
    images: ["https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"],
    rating: 4.1,
    numReviews: 14
  },
  
  {
    name: "Coconut Oil",
    description: "Pure cold-pressed virgin coconut oil, perfect for cooking, hair care, and skin nourishment.",
    price: 350,
    discountPrice: 310,
    category: "Oil",
    stock: 60,
    unit: "liter",
    brand: "DesiFarm",
    isOrganic: true,
    isFeatured: true,
    images: ["https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400"],
    rating: 4.8,
    numReviews: 32
  },
  {
    name: "Sunflower Oil",
    description: "Light and healthy refined sunflower oil, low in saturated fats and ideal for everyday frying.",
    price: 180,
    discountPrice: 160,
    category: "Oil",
    stock: 80,
    unit: "liter",
    brand: "NatureBliss",
    isOrganic: false,
    isFeatured: true,
    images: ["https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400"],
    rating: 4.3,
    numReviews: 24
  },
  
  {
    name: "Sesame Oil",
    description: "Cold-pressed pure sesame oil with a deep nutty flavor, widely used in Indian and Asian cuisine.",
    price: 280,
    discountPrice: 250,
    category: "Oil",
    stock: 35,
    unit: "liter",
    brand: "DesiFarm",
    isOrganic: true,
    isFeatured: false,
    images: ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400"],
    rating: 4.5,
    numReviews: 19
  }

  



];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Products insert
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`✅ ${products.length} Products inserted with images`);

   // Admin user
    await User.deleteMany({ email: 'admin@freshmart.com' });
    const hashedPassword = await bcrypt.hash('admin123', 12);
    await User.create({
      name:     'Admin User',
      email:    'admin@freshmart.com',
      password: hashedPassword,
      role:     'admin',
      phone:    '+91 98765 00000',
    });
    console.log('✅ Admin user created');
    console.log('   Email:    admin@freshmart.com');
    console.log('   Password: admin123');
    console.log('   Role:     admin');
    console.log('\n🎉 Ab login karo token lo!');

    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}


seed();