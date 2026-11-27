const express = require("express");
const db = require("./db");
const app = express();
const PORT = 3000;
const cors = require("cors");

app.use(cors());

app.use(express.json());

app.get("/api/orders", (req, res) => {
    try {
        const orders = db.prepare("SELECT * FROM Orders").all();
        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Ошибка получения заказов" });
    }
});

app.post("/api/orders", (req, res) => {
    try {
        const { title, size, quantity, price } = req.body;
        if (!title || !size || !Number.isInteger(quantity) || quantity <= 0 || !Number.isFinite(price) || price <= 0) {
            return res.status(400).json({ message: "Заполните все поля заказа" });
        }
        const result = db.prepare(`
            INSERT INTO Orders (title, size, quantity, price)
            VALUES (?, ?, ?, ?)
        `).run(title.trim(), size, quantity, price);
        res.status(201).json({ message: "Заказ добавлен", id: result.lastInsertRowid });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Ошибка добавления заказа" });
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
