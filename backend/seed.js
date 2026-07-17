// Populates the database with sample products and an admin user.
// Run with: npm run seed
require("dotenv").config();
const connectDB = require("./config/db");
const Product = require("./models/Product");
const User = require("./models/User");

const products = [
  {
    name: "Wireless Noise-Cancelling Headphones",
    description: "Over-ear Bluetooth headphones with active noise cancellation and 30-hour battery life.",
    price: 129.99,
    category: "Electronics",
    image: "https://placehold.co/400x400?text=Headphones",
    stock: 25,
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with hot-swappable switches.",
    price: 89.99,
    category: "Electronics",
    image: "https://placehold.co/400x400?text=Keyboard",
    stock: 40,
  },
  {
    name: "Ceramic Pour-Over Coffee Set",
    description: "Hand-glazed ceramic dripper and carafe set for pour-over coffee.",
    price: 45.0,
    category: "Home",
    image: "https://placehold.co/400x400?text=Coffee+Set",
    stock: 15,
  },
  {
    name: "Running Shoes",
    description: "Lightweight breathable running shoes with responsive cushioning.",
    price: 74.5,
    category: "Apparel",
    image: "https://placehold.co/400x400?text=Shoes",
    stock: 60,
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Insulated 32oz water bottle, keeps drinks cold for 24 hours.",
    price: 24.99,
    category: "Home",
    image: "https://placehold.co/400x400?text=Water+Bottle",
    stock: 100,
  },
  {
    name: "Canvas Backpack",
    description: "Durable canvas backpack with laptop sleeve and leather trim.",
    price: 59.99,
    category: "Apparel",
    image: "https://placehold.co/400x400?text=Backpack",
    stock: 30,
  },
];

const seed = async () => {
  await connectDB();

  await Product.deleteMany({});
  await Product.insertMany(products);

  const adminExists = await User.findOne({ email: "admin@example.com" });
  if (!adminExists) {
    await User.create({
      name: "Admin",
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
    });
  }

  console.log("Seed complete: products loaded, admin user ready (admin@example.com / admin123)");
  process.exit();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
