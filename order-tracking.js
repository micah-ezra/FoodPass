document.addEventListener("DOMContentLoaded", function () {
    function readStorage(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return value === null ? fallback : value;
        } catch (error) {
            return fallback;
        }
    }

    let order = readStorage("foodpassCurrentOrder", null);
    if (!order) {
        const orders = readStorage("foodpassOrders", []);
        order = Array.isArray(orders) ? orders[0] : null;
    }

    const orderId = document.getElementById("trackingOrderId");
    const orderDate = document.getElementById("trackingOrderDate");
    const currentStatusText = document.getElementById("currentStatusText");
    const fulfillmentText = document.getElementById("trackingFulfillmentText");
    const stepThreeTitle = document.getElementById("stepThreeTitle");
    const itemsContainer = document.getElementById("trackingItems");
    const cartCount = document.getElementById("cartCount");

    function money(value) {
        return "₱" + Number(value || 0).toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function formatDate(value) {
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return "Date unavailable";
        return date.toLocaleString("en-PH", {
            month: "short", day: "numeric", year: "numeric",
            hour: "numeric", minute: "2-digit"
        });
    }

    function renderItems(items) {
        itemsContainer.innerHTML = "";
        (Array.isArray(items) ? items : []).forEach(item => {
            const row = document.createElement("div");
            row.className = "tracking-item";
            const imageWrap = document.createElement("div");
            if (item.image) {
                const image = document.createElement("img");
                image.src = item.image;
                image.alt = item.name || "Food item";
                image.onerror = function () {
                    imageWrap.className = "tracking-item-image";
                    imageWrap.innerHTML = '<i class="bi bi-egg-fried"></i>';
                };
                imageWrap.appendChild(image);
            } else {
                imageWrap.className = "tracking-item-image";
                imageWrap.innerHTML = '<i class="bi bi-egg-fried"></i>';
            }
            const name = document.createElement("span");
            name.textContent = (item.name || "Food Item") + " × " + (Number(item.quantity) || 1);
            const price = document.createElement("strong");
            price.textContent = money((Number(item.price) || 0) * (Number(item.quantity) || 1));
            row.append(imageWrap, name, price);
            itemsContainer.appendChild(row);
        });
    }

    function render() {
        if (!order) {
            orderId.textContent = "No active order";
            orderDate.textContent = "Place an order to see its tracking details.";
            currentStatusText.textContent = "No order found";
            fulfillmentText.textContent = "Your recent order will appear here.";
            return;
        }

        const steps = [
            "Order Placed",
            "Order Confirmed",
            "Preparing Your Food",
            order.fulfillment === "pickup" ? "Ready for Pickup" : "Out for Delivery",
            "Completed"
        ];
        const currentStep = Math.max(0, Math.min(4, Number(order.currentStep) || 0));

        orderId.textContent = "#" + (order.orderId || "FoodPass Order");
        orderDate.textContent = formatDate(order.date);
        currentStatusText.textContent = steps[currentStep];
        fulfillmentText.textContent = order.fulfillment === "pickup"
            ? "Your order is being prepared for pickup at the selected branch."
            : "Your food is being prepared for delivery.";
        stepThreeTitle.textContent = steps[3];

        document.querySelectorAll(".timeline-step").forEach((step, index) => {
            step.classList.remove("completed", "current", "pending");
            if (index < currentStep) {
                step.classList.add("completed");
            } else if (index === currentStep) {
                step.classList.add("current");
            } else {
                step.classList.add("pending");
            }

            const timeText = step.querySelector("p");
            if (index <= currentStep) {
                const history = Array.isArray(order.statusHistory) ? order.statusHistory[index] : null;
                timeText.textContent = history && history.date ? formatDate(history.date) : "Updated";
            } else {
                timeText.textContent = "Pending";
            }
            const marker = step.querySelector(".timeline-marker");
            marker.innerHTML = index <= currentStep
                ? '<i class="bi bi-check-lg"></i>'
                : '<i class="bi bi-circle"></i>';
        });

        renderItems(order.items);
    }

    document.getElementById("trackingHelpButton").addEventListener("click", function () {
        const subject = encodeURIComponent("FoodPass order assistance " + (order ? order.orderId : ""));
        window.location.href = "mailto:support@foodpass.example?subject=" + subject;
    });

    let cart = readStorage("foodpassCart", []);
    if (!Array.isArray(cart)) cart = [];
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    }

    render();
});

// =====================================
// UPDATE NAVBAR CUSTOMER NAME
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const navbarUserName =
        document.getElementById("navbarUserName");

    let customerProfile = {};

    try {
        customerProfile = JSON.parse(
            localStorage.getItem("foodpassCustomerProfile")
        ) || {};

    } catch (error) {
        customerProfile = {};
    }

    if (navbarUserName) {
        navbarUserName.textContent =
            customerProfile.fullName ||
            customerProfile.name ||
            "Guest";
    }

});
