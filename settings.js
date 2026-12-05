
document.addEventListener("DOMContentLoaded", function () {

    const profileKey = "foodpassCustomerProfile";
    const accountsKey = "foodpassAccounts";
    const addressKey = "foodpassCustomerAddress";
    const notificationKey = "foodpassNotificationSettings";

    const profileForm = document.getElementById("profileForm");
    const addressForm = document.getElementById("addressForm");
    const passwordForm = document.getElementById("passwordForm");

    const customerName = document.getElementById("customerName");
    const customerEmail = document.getElementById("customerEmail");
    const customerPhone = document.getElementById("customerPhone");

    const addressLabel = document.getElementById("addressLabel");
    const addressPhone = document.getElementById("addressPhone");
    const streetAddress = document.getElementById("streetAddress");
    const addressCity = document.getElementById("addressCity");
    const addressProvince = document.getElementById("addressProvince");
    const addressPostal = document.getElementById("addressPostal");
    const addressNotes = document.getElementById("addressNotes");

    const currentPassword = document.getElementById("currentPassword");
    const newPassword = document.getElementById("newPassword");
    const confirmPassword = document.getElementById("confirmPassword");

    const orderNotifications = document.getElementById("orderNotifications");
    const promoNotifications = document.getElementById("promoNotifications");
    const saveNotifications = document.getElementById("saveNotifications");

    const navbarUserName = document.getElementById("navbarUserName");
    const cartCount = document.getElementById("cartCount");

    function getStorage(key, defaultValue) {

        try {

            const data = JSON.parse(localStorage.getItem(key));

            return data !== null ? data : defaultValue;

        } catch (error) {

            return defaultValue;

        }

    }

    function normalizePhone(number) {

        return String(number || "").replace(/[\s()-]/g, "");

    }

    function getCustomerProfile() {

        return getStorage(profileKey, {});

    }

    function getAccounts() {

        const accounts = getStorage(accountsKey, []);

        return Array.isArray(accounts) ? accounts : [];

    }

    function findCustomerAccount(accounts, profile) {

        const profileEmail = (profile.email || "").toLowerCase();
        const profilePhone = normalizePhone(profile.phone);

        return accounts.find(function (account) {

            const accountEmail = (account.email || "").toLowerCase();
            const accountPhone = normalizePhone(account.phone);

            return (
                (profileEmail !== "" && accountEmail === profileEmail) ||
                (profilePhone !== "" && accountPhone === profilePhone)
            );

        });

    }

    function loadProfile() {

        const profile = getCustomerProfile();

        if (customerName) {
            customerName.value = profile.fullName || profile.name || "";
        }

        if (customerEmail) {
            customerEmail.value = profile.email || "";
        }

        if (customerPhone) {
            customerPhone.value = profile.phone || "";
        }

        if (navbarUserName) {

            navbarUserName.textContent =
                profile.fullName ||
                profile.name ||
                "Guest";

        }

    }

    function loadAddress() {

        const address = getStorage(addressKey, {});

        if (addressLabel) {
            addressLabel.value = address.label || "Home";
        }

        if (addressPhone) {
            addressPhone.value = address.phone || "";
        }

        if (streetAddress) {
            streetAddress.value = address.street || "";
        }

        if (addressCity) {
            addressCity.value = address.city || "";
        }

        if (addressProvince) {
            addressProvince.value = address.province || "";
        }

        if (addressPostal) {
            addressPostal.value = address.postal || "";
        }

        if (addressNotes) {
            addressNotes.value = address.notes || "";
        }

    }

    function loadNotifications() {

        const settings = getStorage(notificationKey, {});

        if (orderNotifications) {
            orderNotifications.checked =
                settings.orderUpdates !== undefined
                    ? settings.orderUpdates
                    : true;
        }

        if (promoNotifications) {
            promoNotifications.checked =
                settings.promotions !== undefined
                    ? settings.promotions
                    : false;
        }

    }

    function updateCartCount() {

        const cart = getStorage("foodpassCart", []);

        const totalQuantity = Array.isArray(cart)
            ? cart.reduce(function (total, item) {

                return total + Number(item.quantity || 0);

            }, 0)
            : 0;

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

    }

    loadProfile();
    loadAddress();
    loadNotifications();
    updateCartCount();

    if (profileForm) {

        profileForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullNameValue = customerName.value.trim();
            const emailValue = customerEmail.value.trim().toLowerCase();
            const phoneValue = customerPhone.value.trim();

            if (
                fullNameValue === "" ||
                emailValue === "" ||
                phoneValue === ""
            ) {

                alert("Please complete all profile fields.");
                return;

            }

            const profile = getCustomerProfile();
            const accounts = getAccounts();

            const existingAccount = findCustomerAccount(accounts, profile);

            if (!existingAccount) {

                alert("Your account could not be found. Please log in again.");
                return;

            }

            const duplicateEmail = accounts.find(function (account) {

                return (
                    account !== existingAccount &&
                    (account.email || "").toLowerCase() === emailValue
                );

            });

            if (duplicateEmail) {

                alert("This email is already used by another account.");
                return;

            }

            const duplicatePhone = accounts.find(function (account) {

                return (
                    account !== existingAccount &&
                    normalizePhone(account.phone) === normalizePhone(phoneValue)
                );

            });

            if (duplicatePhone) {

                alert("This phone number is already used by another account.");
                return;

            }

            existingAccount.fullName = fullNameValue;
            existingAccount.email = emailValue;
            existingAccount.phone = phoneValue;

            localStorage.setItem(
                accountsKey,
                JSON.stringify(accounts)
            );

            const updatedProfile = {
                ...profile,
                fullName: fullNameValue,
                email: emailValue,
                phone: phoneValue,
                isLoggedIn: true
            };

            localStorage.setItem(
                profileKey,
                JSON.stringify(updatedProfile)
            );

            loadProfile();

            alert("Your profile information has been updated.");

        });

    }

    if (addressForm) {

        addressForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const address = {

                label: addressLabel.value,
                phone: addressPhone.value.trim(),
                street: streetAddress.value.trim(),
                city: addressCity.value.trim(),
                province: addressProvince.value.trim(),
                postal: addressPostal.value.trim(),
                notes: addressNotes.value.trim()

            };

            if (
                address.phone === "" ||
                address.street === "" ||
                address.city === "" ||
                address.province === ""
            ) {

                alert("Please complete your delivery address.");
                return;

            }

            localStorage.setItem(
                addressKey,
                JSON.stringify(address)
            );

            alert("Your delivery address has been saved.");

        });

    }

    document.querySelectorAll(".password-toggle").forEach(function (button) {

        button.addEventListener("click", function () {

            const input = document.getElementById(button.dataset.target);
            const icon = button.querySelector("i");

            if (!input || !icon) return;

            if (input.type === "password") {

                input.type = "text";
                icon.classList.replace("bi-eye", "bi-eye-slash");

            } else {

                input.type = "password";
                icon.classList.replace("bi-eye-slash", "bi-eye");

            }

        });

    });

    if (passwordForm) {

        passwordForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const currentPasswordValue = currentPassword.value;
            const newPasswordValue = newPassword.value;
            const confirmPasswordValue = confirmPassword.value;

            if (
                currentPasswordValue === "" ||
                newPasswordValue === "" ||
                confirmPasswordValue === ""
            ) {

                alert("Please complete all password fields.");
                return;

            }

            if (newPasswordValue.length < 8) {

                alert("Your new password must contain at least 8 characters.");
                newPassword.focus();
                return;

            }

            if (newPasswordValue !== confirmPasswordValue) {

                alert("The new password and confirmation password do not match.");

                confirmPassword.value = "";
                confirmPassword.focus();

                return;

            }

            if (currentPasswordValue === newPasswordValue) {

                alert("Your new password must be different from your current password.");
                newPassword.value = "";
                confirmPassword.value = "";
                newPassword.focus();

                return;

            }

            const profile = getCustomerProfile();
            const accounts = getAccounts();

            const existingAccount = findCustomerAccount(accounts, profile);

            if (!existingAccount) {

                alert("Your account could not be found. Please log in again.");
                return;

            }

            if (existingAccount.password !== currentPasswordValue) {

                alert("Your current password is incorrect.");

                currentPassword.value = "";
                currentPassword.focus();

                return;

            }

            existingAccount.password = newPasswordValue;

            localStorage.setItem(
                accountsKey,
                JSON.stringify(accounts)
            );

            alert("Your password has been changed successfully.");

            passwordForm.reset();

        });

    }

    if (saveNotifications) {

        saveNotifications.addEventListener("click", function () {

            const settings = {

                orderUpdates: orderNotifications.checked,
                promotions: promoNotifications.checked

            };

            localStorage.setItem(
                notificationKey,
                JSON.stringify(settings)
            );

            alert("Your notification preferences have been saved.");

        });

    }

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
