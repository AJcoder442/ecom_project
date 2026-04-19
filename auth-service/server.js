const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const users = []; // temporary in-memory DB

const JWT_SECRET = "secret123";

// REGISTER
app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    users.push({
        id: users.length + 1,
        username,
        password: hashedPassword
    });

    res.json({ message: "User registered successfully" });
});

// LOGIN
app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "1h" }
    );

    res.json({ token });
});

// PROTECTED ROUTE
app.get("/profile", (req, res) => {
    const token = req.headers.authorization;

    if (!token) return res.status(401).json({ message: "No token" });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        res.json({ message: "Welcome", user: decoded });
    } catch (err) {
        res.status(401).json({ message: "Invalid token" });
    }
});

app.listen(4000, () => {
    console.log("Auth service running on port 4000");
});
