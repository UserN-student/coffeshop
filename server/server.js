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

app.delete("/api/orders/:id", (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Некорректный ID заказа" });
        }
        const result = db.prepare(`
            DELETE FROM Orders
            WHERE id = ?
        `).run(id);
        if (result.changes === 0) {
            return res.status(404).json({ message: "Заказ не найден" });
        }
        res.json({ message: "Заказ удалён" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Ошибка удаления заказа" });
    }
});

app.patch("/api/orders/:id", (req, res) => {
    try {
        const id = Number(req.params.id);
        const { completed } = req.body;
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Некорректный ID заказа" });
        }
        if (typeof completed !== "boolean") {
            return res.status(400).json({ message: "Статус должен быть true или false" });
        }
        const result = db.prepare(`
            UPDATE Orders
            SET completed = ?
            WHERE id = ?
        `).run(completed ? 1 : 0, id);
        if (result.changes === 0) {
            return res.status(404).json({ message: "Заказ не найден" });
        }
        res.json({ message: "Статус заказа обновлён" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Ошибка изменения статуса" });
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
