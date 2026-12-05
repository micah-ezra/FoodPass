document.addEventListener("DOMContentLoaded", function () {
    const itemsContainer = document.getElementById("checkoutItems");
    const emptyCheckout = document.getElementById("emptyCheckout");
    const subtotalValue = document.getElementById("subtotalValue");
    const deliveryFeeValue = document.getElementById("deliveryFeeValue");
    const discountValue = document.getElementById("discountValue");
    const totalValue = document.getElementById("totalValue");
    const payButtonTotal = document.getElementById("payButtonTotal");
    const payNowButton = document.getElementById("payNowButton");
    const checkoutMessage = document.getElementById("checkoutMessage");
    const deliveryAddress = document.getElementById("deliveryAddress");
    const deliveryAddressWrap = document.getElementById("deliveryAddressWrap");
    const pickupNote = document.getElementById("pickupNote");
    const paymentNote = document.getElementById("paymentNote");
    const cartCount = document.getElementById("cartCount");

    function readStorage(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return value === null ? fallback : value;
        } catch (error) {
            return fallback;
        }
    }

    let checkoutItems = readStorage("foodpassCheckout", []);
    if (!Array.isArray(checkoutItems) || checkoutItems.length === 0) {
        checkoutItems = readStorage("foodpassCart", []);
    }

    checkoutItems = checkoutItems.map(item => ({
        ...item,
        quantity: Math.max(1, Number(item.quantity) || 1),
        price: Math.max(0, Number(item.price) || 0)
    }));

    const membership = readStorage("foodpassMembership", {});
    const isPremium = Boolean(membership && membership.isSubscribed);
    const discountRate = isPremium ? 0.10 : 0;
    const deliveryFee = 20;

    function money(value) {
        return "₱" + Number(value || 0).toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function selectedValue(name) {
        const selected = document.querySelector('input[name="' + name + '"]:checked');
        return selected ? selected.value : "";
    }

    function getSubtotal() {
        return checkoutItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }

    function getTotals() {
        const subtotal = getSubtotal();
        const fulfillment = selectedValue("fulfillment") || "delivery";
        const fee = fulfillment === "delivery" ? deliveryFee : 0;
        const discount = subtotal * discountRate;
        return { subtotal, fee, discount, total: Math.max(0, subtotal + fee - discount) };
    }

    function renderItems() {
        itemsContainer.innerHTML = "";
        if (!checkoutItems.length) {
            emptyCheckout.hidden = false;
            payNowButton.disabled = true;
            return;
        }
        emptyCheckout.hidden = true;
        checkoutItems.forEach(item => {
            const row = document.createElement("article");
            row.className = "checkout-item";
            const imageWrap = document.createElement("div");
            if (item.image) {
                const image = document.createElement("img");
                image.src = item.image;
                image.alt = item.name || "Food item";
                image.onerror = function () {
                    imageWrap.className = "item-placeholder";
                    imageWrap.innerHTML = '<i class="bi bi-egg-fried"></i>';
                };
                imageWrap.appendChild(image);
            } else {
                imageWrap.className = "item-placeholder";
                imageWrap.innerHTML = '<i class="bi bi-egg-fried"></i>';
            }

            const info = document.createElement("div");
            const name = document.createElement("h3");
            name.textContent = item.name || "Food Item";
            const branch = document.createElement("p");
            branch.textContent = item.branchName
                ? item.branchName + (item.branchLocation ? " · " + item.branchLocation : "")
                : "FoodPass Branch";
            const quantity = document.createElement("span");
            quantity.className = "item-quantity";
            quantity.textContent = "Qty: " + item.quantity + " × " + money(item.price);
            info.append(name, branch, quantity);

            const price = document.createElement("strong");
            price.className = "checkout-item-price";
            price.textContent = money(item.price * item.quantity);
            row.append(imageWrap, info, price);
            itemsContainer.appendChild(row);
        });
        payNowButton.disabled = false;
    }

    function updateTotals() {
        const totals = getTotals();
        subtotalValue.textContent = money(totals.subtotal);
        deliveryFeeValue.textContent = money(totals.fee);
        discountValue.textContent = "-" + money(totals.discount);
        totalValue.textContent = money(totals.total);
        payButtonTotal.textContent = money(totals.total);
        deliveryAddressWrap.hidden = selectedValue("fulfillment") === "pickup";
        pickupNote.hidden = selectedValue("fulfillment") !== "pickup";
        if (!isPremium) {
            document.querySelector(".discount-row span").textContent = "FoodPass Premium Discount (10%)";
        }
    }

    document.querySelectorAll('input[name="fulfillment"]').forEach(input => {
        input.addEventListener("change", updateTotals);
    });

    document.querySelectorAll('input[name="paymentMethod"]').forEach(input => {
        input.addEventListener("change", function () {
            const method = selectedValue("paymentMethod");
            paymentNote.querySelector("span").textContent =
                method === "Cash on Delivery / Pickup"
                    ? "Pay in cash when your delivery arrives or when you collect your pickup order."
                    : "Demo checkout: " + method + " is selected. No real payment will be processed.";
        });
    });

    payNowButton.addEventListener("click", function () {
        checkoutMessage.textContent = "";
        if (!checkoutItems.length) {
            checkoutMessage.textContent = "Your checkout is empty. Please return to your cart.";
            return;
        }

        const fulfillment = selectedValue("fulfillment") || "delivery";
        const paymentMethod = selectedValue("paymentMethod") || "GCash";
        const address = deliveryAddress.value.trim();

        if (fulfillment === "delivery" && !address) {
            checkoutMessage.textContent = "Please enter your complete delivery address.";
            deliveryAddress.focus();
            return;
        }

        const totals = getTotals();
        const now = new Date();
        const orderId = "FP-" + now.getFullYear() +
            String(now.getMonth() + 1).padStart(2, "0") +
            String(now.getDate()).padStart(2, "0") + "-" +
            String(now.getTime()).slice(-6);

        const orders = readStorage("foodpassOrders", []);
        const order = {
            orderId: orderId,
            date: now.toISOString(),
            status: "Preparing Your Food",
            currentStep: 2,
            items: checkoutItems,
            subtotal: totals.subtotal,
            deliveryFee: totals.fee,
            discount: totals.discount,
            total: totals.total,
            paymentMethod: paymentMethod,
            fulfillment: fulfillment,
            deliveryAddress: fulfillment === "delivery" ? address : "",
            estimatedTime: "20 – 30 mins",
            statusHistory: [
                { status: "Order Placed", date: now.toISOString() },
                { status: "Order Confirmed", date: now.toISOString() },
                { status: "Preparing Your Food", date: now.toISOString() }
            ]
        };

        const safeOrders = Array.isArray(orders) ? orders : [];
        safeOrders.unshift(order);
        localStorage.setItem("foodpassOrders", JSON.stringify(safeOrders));
        localStorage.setItem("foodpassCurrentOrder", JSON.stringify(order));
        localStorage.setItem("foodpassCheckout", JSON.stringify(checkoutItems));

        // Remove only the purchased matching items from the cart.
        let cart = readStorage("foodpassCart", []);
        if (!Array.isArray(cart)) cart = [];
        checkoutItems.forEach(orderedItem => {
            const index = cart.findIndex(cartItem =>
                cartItem.name === orderedItem.name &&
                cartItem.price === orderedItem.price &&
                cartItem.branchId === orderedItem.branchId &&
                cartItem.branchName === orderedItem.branchName &&
                Number(cartItem.quantity) === Number(orderedItem.quantity)
            );
            if (index !== -1) cart.splice(index, 1);
        });
        localStorage.setItem("foodpassCart", JSON.stringify(cart));

        window.location.href = "order-confirmation.html";
    });

    let cart = readStorage("foodpassCart", []);
    if (!Array.isArray(cart)) cart = [];
    const count = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    if (cartCount) cartCount.textContent = count;

    renderItems();
    updateTotals();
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
