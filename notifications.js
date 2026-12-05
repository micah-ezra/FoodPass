
document.addEventListener("DOMContentLoaded", function () {

    const notificationList = document.getElementById("notificationList");
    const emptyNotifications = document.getElementById("emptyNotifications");

    const unreadSummary = document.getElementById("unreadSummary");
    const navUnreadCount = document.getElementById("navUnreadCount");

    const markAllRead = document.getElementById("markAllRead");
    const clearAllNotifications = document.getElementById("clearAllNotifications");

    const notificationTabs = document.querySelectorAll(".notification-tab");

    const notificationModalElement = document.getElementById("notificationModal");

    const notificationModal = new bootstrap.Modal(
        notificationModalElement
    );


    function getLocalData(key, fallback) {

        try {

            const data = localStorage.getItem(key);

            return data ? JSON.parse(data) : fallback;

        } catch (error) {

            return fallback;

        }

    }

    function saveNotifications() {

        localStorage.setItem(
            "foodpassNotifications",
            JSON.stringify(notifications)
        );

    }

    let notifications = getLocalData("foodpassNotifications", []);

    if (!Array.isArray(notifications)) {
        notifications = [];
    }

    const notificationSettings = getLocalData(
        "foodpassNotificationSettings",
        {}
    );

    let currentFilter = "all";


    function isNotificationEnabled(category) {

        const settings = getLocalData(
            "foodpassNotificationSettings",
            {}
        );

        const preferenceMap = {
            orders: ["orderNotifications", "orderUpdates", "orders"],
            promotions: ["promotionNotifications", "promotions", "offers"],
            membership: ["membershipNotifications", "membershipUpdates"],
            account: ["accountNotifications", "accountUpdates"]
        };

        const keys = preferenceMap[category] || [];

        for (const key of keys) {

            if (Object.prototype.hasOwnProperty.call(settings, key)) {
                return settings[key] !== false;
            }

        }

        return true;

    }


    function getNotificationIcon(category) {

        const icons = {
            orders: "bi-bag-check",
            promotions: "bi-tag",
            membership: "bi-award",
            account: "bi-person-check"
        };

        return icons[category] || "bi-bell";

    }


    function formatDate(dateValue) {

        if (!dateValue) {
            return "Recently";
        }

        const date = new Date(dateValue);

        if (isNaN(date.getTime())) {
            return "Recently";
        }

        const now = new Date();
        const difference = now - date;

        const minutes = Math.floor(difference / 60000);
        const hours = Math.floor(difference / 3600000);
        const days = Math.floor(difference / 86400000);

        if (minutes < 1) return "Just now";
        if (minutes < 60) return minutes + " minutes ago";
        if (hours < 24) return hours + " hours ago";
        if (days === 1) return "Yesterday";

        if (days < 7) return days + " days ago";

        return date.toLocaleDateString("en-PH", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });

    }

    function updateCounts() {

        const unread = notifications.filter(
            notification => !notification.isRead
        ).length;

        unreadSummary.textContent =
            unread + (unread === 1
                ? " Unread Notification"
                : " Unread Notifications");

        navUnreadCount.style.display =
            unread > 0 ? "block" : "none";

        document.getElementById("allCount").textContent =
            notifications.length;

    }

    function renderNotifications() {

        notificationList.innerHTML = "";

        updateCounts();

        const filteredNotifications = notifications.filter(notification => {

            if (currentFilter === "all") {
                return true;
            }

            return notification.category === currentFilter;

        });

        const visibleNotifications = filteredNotifications.filter(
            notification => isNotificationEnabled(notification.category)
        );

        if (visibleNotifications.length === 0) {

            notificationList.classList.add("d-none");
            emptyNotifications.classList.remove("d-none");

        } else {

            notificationList.classList.remove("d-none");
            emptyNotifications.classList.add("d-none");

        }


        visibleNotifications.forEach(notification => {

            const item = document.createElement("div");

            item.className = "notification-item";

            if (!notification.isRead) {
                item.classList.add("unread");
            }

            const icon = getNotificationIcon(notification.category);

            const title = document.createElement("h4");
            title.textContent = notification.title || "FoodPass Notification";

            const message = document.createElement("p");
            message.textContent = notification.message || "";

            const time = document.createElement("span");
            time.className = "notification-time";
            time.textContent = formatDate(notification.date);

            const iconContainer = document.createElement("div");
            iconContainer.className =
                "notification-item-icon " + notification.category;

            const iconElement = document.createElement("i");
            iconElement.className = "bi " + icon;

            iconContainer.appendChild(iconElement);

            const content = document.createElement("div");
            content.className = "notification-item-content";

            const header = document.createElement("div");
            header.className = "notification-item-header";

            header.appendChild(title);

            if (!notification.isRead) {

                const dot = document.createElement("span");
                dot.className = "notification-unread-dot";

                header.appendChild(dot);

            }

            content.appendChild(header);
            content.appendChild(message);
            content.appendChild(time);


            // ACTIONS

            const actions = document.createElement("div");
            actions.className = "notification-item-actions";

            const viewButton = document.createElement("button");
            viewButton.type = "button";
            viewButton.textContent = "View details";

            viewButton.addEventListener("click", function (event) {

                event.stopPropagation();

                openNotification(notification.id);

            });

            actions.appendChild(viewButton);


            if (!notification.isRead) {

                const readButton = document.createElement("button");
                readButton.type = "button";
                readButton.textContent = "Mark as read";

                readButton.addEventListener("click", function (event) {

                    event.stopPropagation();

                    markAsRead(notification.id);

                });

                actions.appendChild(readButton);

            }


            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-notification";
            deleteButton.innerHTML = '<i class="bi bi-trash3"></i>';

            deleteButton.setAttribute("aria-label", "Delete notification");

            deleteButton.addEventListener("click", function (event) {

                event.stopPropagation();

                deleteNotification(notification.id);

            });

            actions.appendChild(deleteButton);

            content.appendChild(actions);

            item.appendChild(iconContainer);
            item.appendChild(content);


            // CLICK NOTIFICATION

            item.addEventListener("click", function () {

                openNotification(notification.id);

            });

            notificationList.appendChild(item);

        });

    }


    function openNotification(id) {

        const notification = notifications.find(
            item => item.id === id
        );

        if (!notification) return;

        notification.isRead = true;

        saveNotifications();
        renderNotifications();

        document.getElementById("notificationModalTitle").textContent =
            notification.title || "FoodPass Notification";

        document.getElementById("notificationModalMessage").textContent =
            notification.message || "";

        document.getElementById("notificationModalDate").textContent =
            formatDate(notification.date);

        document.getElementById("modalNotificationIcon").innerHTML =
            '<i class="bi ' +
            getNotificationIcon(notification.category) +
            '"></i>';

        notificationModal.show();

    }


    function markAsRead(id) {

        const notification = notifications.find(
            item => item.id === id
        );

        if (!notification) return;

        notification.isRead = true;

        saveNotifications();
        renderNotifications();

    }


   
    markAllRead.addEventListener("click", function () {

        notifications.forEach(notification => {
            notification.isRead = true;
        });

        saveNotifications();
        renderNotifications();

    });


    function deleteNotification(id) {

        notifications = notifications.filter(
            notification => notification.id !== id
        );

        saveNotifications();
        renderNotifications();

    }

    clearAllNotifications.addEventListener("click", function () {

        if (notifications.length === 0) {
            return;
        }

        const confirmClear = confirm(
            "Are you sure you want to clear all notifications?"
        );

        if (!confirmClear) return;

        notifications = [];

        saveNotifications();
        renderNotifications();

    });

    notificationTabs.forEach(tab => {

        tab.addEventListener("click", function () {

            notificationTabs.forEach(button => {
                button.classList.remove("active");
            });

            this.classList.add("active");

            currentFilter = this.dataset.filter;

            renderNotifications();

        });

    });



    renderNotifications();

});
document.addEventListener("DOMContentLoaded", function () {

    function updateCartCount() {

        const cart = JSON.parse(
            localStorage.getItem("foodpassCart")
        ) || [];

        const totalQuantity = cart.reduce(function (total, item) {

            return total + Number(item.quantity || 0);

        }, 0);

        const cartCount = document.getElementById("cartCount");

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

    }

    updateCartCount();

});

document.addEventListener("DOMContentLoaded", function () {

    const navbarUserName = document.getElementById("navbarUserName");

    // Get logged-in user's information
    const customerProfile = JSON.parse(
        localStorage.getItem("foodpassCustomerProfile")
    );

    if (customerProfile && navbarUserName) {
        navbarUserName.textContent =
            customerProfile.fullName || customerProfile.name || "Guest";
    }

});