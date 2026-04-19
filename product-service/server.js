const express = require("express");
const jwt = require("jsonwebtoken");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

const SECRET = "secret123";

// -------------------- POSTGRES CONNECTION --------------------
const pool = new Pool({
  user: "admin",
  host: "database",   // docker service name
  database: "shopdb",
  password: "admin123",
  port: 5432
});

// -------------------- JWT MIDDLEWARE --------------------
function verifyToken(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// -------------------- PRODUCTS --------------------
let products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 }
];

app.get("/products", verifyToken, (req, res) => {
  res.json(products);
});

// -------------------- ADD TO CART (POSTGRES) --------------------
app.post("/cart/add", verifyToken, async (req, res) => {
  const userId = req.user.id;
  const { id, name, price } = req.body;

  await pool.query(
    "INSERT INTO carts (user_id, product_id, name, price) VALUES ($1, $2, $3, $4)",
    [userId, id, name, price]
  );

  res.json({ message: "Product added to cart (DB)" });
});

// -------------------- VIEW CART --------------------
app.get("/cart", verifyToken, async (req, res) => {
  const userId = req.user.id;

  const result = await pool.query(
    "SELECT * FROM carts WHERE user_id = $1",
    [userId]
  );

  res.json(result.rows);
});

// -------------------- CHECKOUT (POSTGRES) --------------------
app.post("/checkout", verifyToken, async (req, res) => {
  const userId = req.user.id;

  const cart = await pool.query(
    "SELECT * FROM carts WHERE user_id = $1",
    [userId]
  );

  if (cart.rows.length === 0) {
    return res.json({ message: "Cart is empty" });
  }

  let total = 0;
  cart.rows.forEach(item => {
    total += item.price;
  });

  // clear cart
  await pool.query(
    "DELETE FROM carts WHERE user_id = $1",
    [userId]
  );

  res.json({
    message: "Order placed successfully",
    total
  });
});

// -------------------- START SERVER --------------------
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
