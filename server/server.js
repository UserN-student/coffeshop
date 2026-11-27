const express = require("express");
const db = require("./db");
const app = express();
const PORT = 3000;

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

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
