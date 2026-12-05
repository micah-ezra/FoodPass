
document.addEventListener("DOMContentLoaded", function () {

    const ordersList = document.getElementById("ordersList");
    const emptyOrders = document.getElementById("emptyOrders");
    const orderCount = document.getElementById("orderCount");
    const orderFilter = document.getElementById("orderFilter");
    const cartCount = document.getElementById("cartCount");


    function getOrders() {
        try {
            const savedOrders = JSON.parse(
                localStorage.getItem("foodpassOrders")
            ) || [];

            return Array.isArray(savedOrders) ? savedOrders : [];

        } catch (error) {
            console.error("Unable to load FoodPass orders:", error);
            return [];
        }
    }


    function updateCartCount() {
        let cart = [];

        try {
            cart = JSON.parse(
                localStorage.getItem("foodpassCart")
            ) || [];

            if (!Array.isArray(cart)) {
                cart = [];
            }

        } catch (error) {
            cart = [];
        }

        const totalQuantity = cart.reduce(function (total, item) {
            return total + Math.max(0, Number(item.quantity) || 0);
        }, 0);

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }
    }

    function formatPrice(price) {
        return "₱" + Number(price || 0).toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function formatDate(dateValue) {
        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return "Date unavailable";
        }

        return date.toLocaleString("en-PH", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit"
        });
    }


    function createOrderItem(item) {
        const quantity = Math.max(1, Number(item.quantity) || 1);
        const price = Number(item.price) || 0;
        const itemName = item.name || "Food Item";
        const branchName = item.branchName || "Branch not specified";
        const branchLocation = item.branchLocation || "";

        const row = document.createElement("div");
        row.className = "order-item";

        const imageWrapper = document.createElement("div");
        imageWrapper.className = "order-item-image";

        if (item.image) {
            const image = document.createElement("img");
            image.src = item.image;
            image.alt = itemName;
            image.loading = "lazy";

            image.onerror = function () {
                imageWrapper.innerHTML =
                    '<div class="order-image-fallback"><i class="bi bi-egg-fried"></i></div>';
            };

            imageWrapper.appendChild(image);

        } else {
            imageWrapper.innerHTML =
                '<div class="order-image-fallback"><i class="bi bi-egg-fried"></i></div>';
        }

        const info = document.createElement("div");
        info.className = "order-item-info";

        const name = document.createElement("h5");
        name.textContent = itemName;

        const quantityText = document.createElement("p");
        quantityText.textContent = "Quantity: " + quantity;

        const branchText = document.createElement("p");
        branchText.className = "order-branch";
        branchText.innerHTML = '<i class="bi bi-geo-alt-fill"></i> ';

        branchText.appendChild(document.createTextNode(
            branchLocation
                ? branchName + " · " + branchLocation
                : branchName
        ));

        info.appendChild(name);
        info.appendChild(quantityText);
        info.appendChild(branchText);

        const lineTotal = document.createElement("div");
        lineTotal.className = "order-item-price";
        lineTotal.textContent = formatPrice(price * quantity);

        row.appendChild(imageWrapper);
        row.appendChild(info);
        row.appendChild(lineTotal);

        return row;
    }


    function openOrderTracking(order) {

        // Save the selected order for the tracking page.
        localStorage.setItem(
            "foodpassTrackingOrder",
            JSON.stringify(order)
        );

        // Pass the order number through the URL.
        window.location.href =
            "order-tracking.html?orderId=" +
            encodeURIComponent(order.orderId || "");
    }

    function createOrderCard(order) {

        const card = document.createElement("article");
        card.className = "order-card";

        // ORDER HEADER
        const header = document.createElement("div");
        header.className = "order-card-header";

        const reference = document.createElement("div");
        reference.className = "order-reference";

        const orderNumber = document.createElement("strong");
        orderNumber.textContent = order.orderId || "FoodPass Order";

        const orderDate = document.createElement("span");
        orderDate.textContent =
            "Checked out on " + formatDate(order.date);

        reference.appendChild(orderNumber);
        reference.appendChild(orderDate);

        const status = document.createElement("span");
        status.className = "order-status";

        const statusIcon = document.createElement("i");
        statusIcon.className = "bi bi-check-circle-fill";

        status.appendChild(statusIcon);
        status.appendChild(
            document.createTextNode(" " + (order.status || "Order Placed"))
        );

        header.appendChild(reference);
        header.appendChild(status);

        // ORDER BODY
        const body = document.createElement("div");
        body.className = "order-card-body";

        const itemsContainer = document.createElement("div");
        itemsContainer.className = "order-items";

        const items = Array.isArray(order.items) ? order.items : [];

        items.forEach(function (item) {
            itemsContainer.appendChild(createOrderItem(item));
        });

        body.appendChild(itemsContainer);

        // ORDER FOOTER
        const footer = document.createElement("div");
        footer.className = "order-card-footer";

        const totalInfo = document.createElement("div");

        const totalLabel = document.createElement("div");
        totalLabel.className = "order-total-label";
        totalLabel.textContent = "Order Total";

        const note = document.createElement("div");
        note.className = "order-footer-note";
        note.textContent = items.length + " item type(s) checked out";

        totalInfo.appendChild(totalLabel);
        totalInfo.appendChild(note);

        const total = document.createElement("strong");
        total.className = "order-total";

        const calculatedTotal = items.reduce(function (sum, item) {
            return sum +
                (Number(item.price) || 0) *
                Math.max(1, Number(item.quantity) || 1);
        }, 0);

        total.textContent = formatPrice(
            order.total !== undefined
                ? order.total
                : calculatedTotal
        );

        footer.appendChild(totalInfo);
        footer.appendChild(total);

  
        const trackingButton = document.createElement("button");
        trackingButton.type = "button";
        trackingButton.className = "view-tracking-btn";

        trackingButton.innerHTML =
            '<i class="bi bi-geo-alt"></i> View Order Tracking';

        trackingButton.addEventListener("click", function () {
            openOrderTracking(order);
        });

        // ADD ELEMENTS TO CARD
        card.appendChild(header);
        card.appendChild(body);
        card.appendChild(footer);
        card.appendChild(trackingButton);

        return card;
    }

   

    function renderOrders() {

        const orders = getOrders();

        ordersList.innerHTML = "";

        let displayedOrders = orders.slice();

        if (orderFilter && orderFilter.value === "recent") {
            displayedOrders.sort(function (a, b) {
                return new Date(b.date) - new Date(a.date);
            });
        }

        if (orderCount) {
            orderCount.textContent = orders.length;
        }

        if (displayedOrders.length === 0) {
            ordersList.classList.add("d-none");
            emptyOrders.classList.remove("d-none");
            return;
        }

        emptyOrders.classList.add("d-none");
        ordersList.classList.remove("d-none");

        displayedOrders.forEach(function (order) {
            ordersList.appendChild(createOrderCard(order));
        });
    }


    if (orderFilter) {
        orderFilter.addEventListener("change", renderOrders);
    }

 

    window.addEventListener("storage", function (event) {

        if (
            event.key === "foodpassOrders" ||
            event.key === "foodpassCart"
        ) {
            renderOrders();
            updateCartCount();
        }
    });

 

    updateCartCount();
    renderOrders();

});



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
