document.addEventListener("DOMContentLoaded", function () {
    function readOrder() {
        try {
            return JSON.parse(localStorage.getItem("foodpassCurrentOrder")) ||
                (JSON.parse(localStorage.getItem("foodpassOrders")) || [])[0] || null;
        } catch (error) {
            return null;
        }
    }

    const order = readOrder();
    const orderId = document.getElementById("confirmationOrderId");
    const estimatedTime = document.getElementById("estimatedTime");

    if (!order) {
        orderId.textContent = "No recent order";
        estimatedTime.textContent = "Unavailable";
        document.querySelector(".confirmation-subtitle").textContent =
            "We could not find a recent order in this browser.";
        return;
    }

    orderId.textContent = "#" + (order.orderId || "FoodPass Order");
    estimatedTime.textContent = order.estimatedTime || "20 – 30 mins";
});
