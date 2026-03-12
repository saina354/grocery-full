# 🛒 FreshMart — Full MERN Stack Grocery E-Commerce

A complete grocery shopping app with MongoDB, Express, React, and Node.js.

---

## 📁 Project Structure

```
grocery-app/
├── backend/
│   ├── models/
│   │   ├── User.js          # bcrypt passwords, wishlist
│   │   ├── Product.js       # reviews, ratings, stock
│   │   ├── Cart.js          # per-user cart, auto-totals
│   │   └── Order.js         # order lifecycle, status
│   ├── routes/
│   │   ├── auth.js          # register, login, profile, password
│   │   ├── products.js      # CRUD, search, filters, pagination, reviews
│   │   ├── cart.js          # add, update, remove, clear
│   │   ├── orders.js        # place, track, admin manage, pay
│   │   └── categories.js    # dynamic category list
│   ├── middleware/
│   │   └── auth.js          # JWT protect + admin guard
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── public/index.html
    └── src/
        ├── pages/
        │   ├── Home.jsx         # hero, categories, featured, CTA
        │   ├── Shop.jsx         # grid, filters, sort, pagination
        │   ├── ProductDetail.jsx # detail, qty, reviews
        │   ├── Cart.jsx         # items, qty update, summary
        │   ├── Checkout.jsx     # address, payment, order place
        │   ├── Orders.jsx       # order history, details
        │   ├── Profile.jsx      # profile, address, password, orders
        │   ├── Login.jsx
        │   └── Register.jsx
        ├── context/
        │   ├── AuthContext.jsx  # JWT login/logout/persist
        │   └── CartContext.jsx  # cart CRUD synced to MongoDB
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── ProductCard.jsx
        │   └── Toast.jsx
        ├── utils/api.js         # axios with JWT interceptor
        ├── App.jsx
        ├── index.js
        ├── index.css
        └── package.json
```

---

## ⚡ Quick Start

### 1. Install & run backend

```bash
cd backend
npm install

# Edit .env — set your MongoDB URI
# MONGO_URI=mongodb://localhost:27017/grocery_store  (local)
# MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/grocery_store  (Atlas)

npm run dev
# → http://localhost:5000
```

### 2. Install & run frontend

```bash
cd frontend
npm install
npm start
# → http://localhost:3000
```

---

## 🔐 API Reference

### Auth  `/api/auth`
| Method | Endpoint          | Auth | Description         |
|--------|-------------------|------|---------------------|
| POST   | /register         | –    | Create account      |
| POST   | /login            | –    | Login, get JWT      |
| GET    | /me               | ✅   | Current user        |
| PUT    | /profile          | ✅   | Update name/phone   |
| PUT    | /change-password  | ✅   | Change password     |

### Products  `/api/products`
| Method | Endpoint       | Auth  | Description                     |
|--------|----------------|-------|---------------------------------|
| GET    | /              | –     | List (search, filter, paginate) |
| GET    | /:id           | –     | Single product + reviews        |
| POST   | /              | Admin | Create product                  |
| PUT    | /:id           | Admin | Update product                  |
| DELETE | /:id           | Admin | Delete product                  |
| POST   | /:id/reviews   | ✅    | Submit review                   |

### Cart  `/api/cart`
| Method | Endpoint          | Auth | Description   |
|--------|-------------------|------|---------------|
| GET    | /                 | ✅   | Get my cart   |
| POST   | /add              | ✅   | Add item      |
| PUT    | /update           | ✅   | Update qty    |
| DELETE | /remove/:id       | ✅   | Remove item   |
| DELETE | /clear            | ✅   | Clear cart    |

### Orders  `/api/orders`
| Method | Endpoint       | Auth  | Description         |
|--------|----------------|-------|---------------------|
| POST   | /              | ✅    | Place order         |
| GET    | /my            | ✅    | My order history    |
| GET    | /:id           | ✅    | Order detail        |
| GET    | /              | Admin | All orders          |
| PUT    | /:id/status    | Admin | Update order status |
| PUT    | /:id/pay       | ✅    | Mark as paid        |

---

## 🌱 Seed Products (MongoDB Shell)

```js
use grocery_store

db.products.insertMany([
  { name:"Organic Bananas",   category:"Fruits",     price:49,  discountPrice:39, stock:100, unit:"dozen",  isOrganic:true,  isFeatured:true,  images:[], description:"Sweet ripe organic bananas, rich in potassium." },
  { name:"Whole Milk 1L",     category:"Dairy",      price:68,  discountPrice:0,  stock:50,  unit:"liter",  isOrganic:false, isFeatured:true,  images:[], description:"Fresh full-cream whole milk from grass-fed cows." },
  { name:"Sourdough Bread",   category:"Bakery",     price:120, discountPrice:99, stock:20,  unit:"piece",  isOrganic:false, isFeatured:true,  images:[], description:"Artisan sourdough baked daily, 72-hour fermentation." },
  { name:"Free Range Eggs",   category:"Dairy",      price:89,  discountPrice:0,  stock:80,  unit:"dozen",  isOrganic:true,  isFeatured:false, images:[], description:"Farm-fresh free range eggs from happy hens." },
  { name:"Baby Spinach 250g", category:"Vegetables", price:35,  discountPrice:29, stock:60,  unit:"pack",   isOrganic:true,  isFeatured:false, images:[], description:"Tender baby spinach leaves, packed with iron." },
  { name:"Cherry Tomatoes",   category:"Vegetables", price:55,  discountPrice:0,  stock:45,  unit:"500g",   isOrganic:false, isFeatured:true,  images:[], description:"Juicy cherry tomatoes bursting with flavour." },
  { name:"Greek Yogurt 400g", category:"Dairy",      price:95,  discountPrice:80, stock:35,  unit:"400g",   isOrganic:false, isFeatured:false, images:[], description:"Thick creamy Greek yogurt with probiotics." },
  { name:"Alphonso Mangoes",  category:"Fruits",     price:299, discountPrice:249,stock:25,  unit:"dozen",  isOrganic:false, isFeatured:true,  images:[], description:"Premium Ratnagiri Alphonso mangoes — king of mangoes!" },
  { name:"Basmati Rice 5kg",  category:"Grains",     price:450, discountPrice:399,stock:40,  unit:"5kg",    isOrganic:false, isFeatured:false, images:[], description:"Long-grain aged basmati rice with beautiful aroma." },
  { name:"Coconut Oil 500ml", category:"Oils",       price:280, discountPrice:0,  stock:30,  unit:"500ml",  isOrganic:true,  isFeatured:false, images:[], description:"Cold-pressed virgin coconut oil, perfect for cooking." },
])
```

---

## 🚀 Deployment

### Backend (Railway / Render)
1. Push backend folder to GitHub
2. Set env vars: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`
3. Deploy — done

### Frontend (Vercel / Netlify)
1. Change `proxy` in package.json → your backend URL
2. Or set `REACT_APP_API_URL` and update `utils/api.js`
3. `npm run build` → deploy `build/` folder
