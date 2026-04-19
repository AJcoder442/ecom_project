
const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// PRODUCTS route (calls product service)
app.get("/products", async (req, res) => {
  const response = await axios.get("http://product:4001/products");
  res.json(response.data);
});

// LOGIN route (calls auth service)
app.post("/login", async (req, res) => {
  const response = await axios.post("http://auth:4000/login", req.body);
  res.json(response.data);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
