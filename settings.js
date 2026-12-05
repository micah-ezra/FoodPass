
document.addEventListener("DOMContentLoaded", function () {

    const profileKey = "foodpassCustomerProfile";
    const addressKey = "foodpassCustomerAddress";
    const notificationKey = "foodpassNotificationSettings";


    const profileForm = document.getElementById("profileForm");
    const addressForm = document.getElementById("addressForm");
    const passwordForm = document.getElementById("passwordForm");

    function loadProfile() {

        const profile = JSON.parse(localStorage.getItem(profileKey)) || {};

        document.getElementById("customerName").value = profile.name || "";
        document.getElementById("customerEmail").value = profile.email || "";
        document.getElementById("customerPhone").value = profile.phone || "";

    }

    function loadAddress() {

        const address = JSON.parse(localStorage.getItem(addressKey)) || {};

        document.getElementById("addressLabel").value = address.label || "Home";
        document.getElementById("addressPhone").value = address.phone || "";
        document.getElementById("streetAddress").value = address.street || "";
        document.getElementById("addressCity").value = address.city || "";
        document.getElementById("addressProvince").value = address.province || "";
        document.getElementById("addressPostal").value = address.postal || "";
        document.getElementById("addressNotes").value = address.notes || "";

    }



    function loadNotifications() {

        const settings = JSON.parse(localStorage.getItem(notificationKey)) || {};

        document.getElementById("orderNotifications").checked =
            settings.orderUpdates !== undefined ? settings.orderUpdates : true;

        document.getElementById("promoNotifications").checked =
            settings.promotions !== undefined ? settings.promotions : false;

    }


    // LOAD ALL SAVED INFORMATION
    loadProfile();
    loadAddress();
    loadNotifications();


    profileForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const profile = {
            name: document.getElementById("customerName").value.trim(),
            email: document.getElementById("customerEmail").value.trim(),
            phone: document.getElementById("customerPhone").value.trim()
        };

        localStorage.setItem(profileKey, JSON.stringify(profile));

        alert("Your profile information has been saved.");

    });


    addressForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const address = {
            label: document.getElementById("addressLabel").value,
            phone: document.getElementById("addressPhone").value.trim(),
            street: document.getElementById("streetAddress").value.trim(),
            city: document.getElementById("addressCity").value.trim(),
            province: document.getElementById("addressProvince").value.trim(),
            postal: document.getElementById("addressPostal").value.trim(),
            notes: document.getElementById("addressNotes").value.trim()
        };

        localStorage.setItem(addressKey, JSON.stringify(address));

        alert("Your delivery address has been saved.");

    });




    document.querySelectorAll(".password-toggle").forEach(function (button) {

        button.addEventListener("click", function () {

            const input = document.getElementById(button.dataset.target);
            const icon = button.querySelector("i");

            if (input.type === "password") {

                input.type = "text";
                icon.classList.replace("bi-eye", "bi-eye-slash");

            } else {

                input.type = "password";
                icon.classList.replace("bi-eye-slash", "bi-eye");

            }

        });

    });


  
    passwordForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const currentPassword = document.getElementById("currentPassword").value;
        const newPassword = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (newPassword.length < 8) {

            alert("Your new password must contain at least 8 characters.");
            return;

        }

        if (newPassword !== confirmPassword) {

            alert("The new password and confirmation password do not match.");
            return;

        }

        if (currentPassword === newPassword) {

            alert("Your new password must be different from your current password.");
            return;

        }

        alert("Password form validated. Connect this section to your authentication backend to securely update the customer's password.");

        passwordForm.reset();

    });


    document.getElementById("saveNotifications").addEventListener("click", function () {

        const settings = {
            orderUpdates: document.getElementById("orderNotifications").checked,
            promotions: document.getElementById("promoNotifications").checked
        };

        localStorage.setItem(notificationKey, JSON.stringify(settings));

        alert("Your notification preferences have been saved.");

    });


    const menuLinks = document.querySelectorAll(".settings-menu-link");

    menuLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            menuLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });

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

    const customerProfile = JSON.parse(
        localStorage.getItem("foodpassCustomerProfile")
    );

    if (navbarUserName) {
        navbarUserName.textContent =
            customerProfile?.fullName ||
            customerProfile?.name ||
            "Guest";
    }

});