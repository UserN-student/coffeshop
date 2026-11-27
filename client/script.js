const orderForm = document.getElementById("orderForm");
const orderTitle = document.getElementById("orderTitle");
const orderSize = document.getElementById("orderSize");
const orderQuantity = document.getElementById("orderQuantity");
const orderPrice = document.getElementById("orderPrice");
const orderList = document.getElementById("orderList");

async function loadOrders() {
    const response = await fetch("http://localhost:3000/api/orders");
    const orders = await response.json();
    orderList.innerHTML = "";

    orders.forEach((order) => {
        const li = document.createElement("li");
        const title = document.createElement("span");
        title.textContent = `${order.title} | ${order.size} | ${order.quantity} шт. | ${order.price} ₽/шт.`;
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";
        deleteButton.addEventListener("click", () => {
            deleteOrder(order.id);
        });
        li.appendChild(title);
        li.appendChild(deleteButton);
        orderList.appendChild(li);
    });
}

orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const newOrder = {
        title: orderTitle.value.trim(),
        size: orderSize.value,
        quantity: Number(orderQuantity.value),
        price: Number(orderPrice.value),
    };
    if (!newOrder.title || newOrder.quantity <= 0 || newOrder.price <= 0) {
        return;
    }
    const response = await fetch("http://localhost:3000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrder),
    });
    if (!response.ok) {
        alert("Не удалось добавить заказ");
        return;
    }
    orderTitle.value = "";
    orderQuantity.value = "1";
    orderPrice.value = "";
    loadOrders();
});

loadOrders();

async function deleteOrder(id) {
    const response = await fetch(`http://localhost:3000/api/orders/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        alert("Не удалось удалить заказ");
        return;
    }
    loadOrders();
}
