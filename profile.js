
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // PROFILE ELEMENTS
    // =====================================

    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const profileAvatar = document.getElementById("profileAvatar");

    const detailName = document.getElementById("detailName");
    const detailEmail = document.getElementById("detailEmail");
    const detailPhone = document.getElementById("detailPhone");

    const savedAddressLabel = document.getElementById("savedAddressLabel");
    const savedAddress = document.getElementById("savedAddress");
    const savedAddressPhone = document.getElementById("savedAddressPhone");

    const logoutBtn = document.getElementById("logoutBtn");
    const confirmLogout = document.getElementById("confirmLogout");

    const logoutModalElement = document.getElementById("logoutModal");


    // =====================================
    // LOCAL STORAGE FUNCTION
    // =====================================

    function getLocalData(key, fallback = {}) {

        try {

            return JSON.parse(localStorage.getItem(key)) || fallback;

        } catch (error) {

            return fallback;

        }

    }


    // =====================================
    // LOAD CUSTOMER PROFILE
    // =====================================

    const customerProfile = getLocalData("foodpassCustomerProfile");

    const customerAddress = getLocalData("foodpassCustomerAddress");


    const fullName =
        customerProfile.fullName ||
        customerProfile.name ||
        "Guest User";

    const email =
        customerProfile.email ||
        customerProfile.emailPhone ||
        "No email address added";

    const phone =
        customerProfile.phone ||
        customerProfile.contactNumber ||
        customerProfile.phoneNumber ||
        "Not provided";


    // DISPLAY CUSTOMER INFORMATION

    if (profileName) {
        profileName.textContent = fullName;
    }

    if (profileEmail) {
        profileEmail.textContent = email;
    }

    if (detailName) {
        detailName.textContent = fullName;
    }

    if (detailEmail) {
        detailEmail.textContent = email;
    }

    if (detailPhone) {
        detailPhone.textContent = phone;
    }


    // =====================================
    // PROFILE AVATAR INITIALS
    // =====================================

    if (profileAvatar && fullName !== "Guest User") {

        const initials = fullName
            .split(" ")
            .filter(name => name.length > 0)
            .map(name => name.charAt(0))
            .slice(0, 2)
            .join("")
            .toUpperCase();

        profileAvatar.textContent = initials;

    }


    // =====================================
    // CUSTOMER ADDRESS
    // =====================================

    const addressLabel =
        customerAddress.label ||
        customerAddress.addressLabel ||
        "Home";

    const street = customerAddress.streetAddress || "";
    const city = customerAddress.city || customerAddress.addressCity || "";
    const province = customerAddress.province || customerAddress.addressProvince || "";
    const postal = customerAddress.postalCode || customerAddress.addressPostal || "";
    const notes = customerAddress.notes || customerAddress.addressNotes || "";

    const addressParts = [
        street,
        city,
        province,
        postal
    ].filter(part => part && part.trim() !== "");


    if (savedAddressLabel && savedAddress) {

        if (addressParts.length > 0) {

            savedAddressLabel.textContent = addressLabel;

            savedAddress.textContent = addressParts.join(", ");

            if (notes) {
                savedAddress.textContent += " | " + notes;
            }

        } else {

            savedAddressLabel.textContent = "No Saved Address";
            savedAddress.textContent = "No delivery address saved yet.";

        }

    }


    // =====================================
    // ADDRESS CONTACT NUMBER
    // =====================================

    const addressPhone =
        customerAddress.phone ||
        customerAddress.contactNumber ||
        customerAddress.addressPhone ||
        "";

    if (savedAddressPhone) {

        savedAddressPhone.innerHTML =
            '<i class="bi bi-telephone"></i> ' +
            (addressPhone || "No contact number");

    }


    // =====================================
    // ORDER STATISTICS
    // =====================================

    const orders = getLocalData("foodpassOrders", []);

    const orderList = Array.isArray(orders) ? orders : [];

    const totalOrders = orderList.length;

    const pendingOrders = orderList.filter(order => {

        const status = String(order.status || "").toLowerCase();

        return [
            "pending",
            "processing",
            "preparing",
            "on the way",
            "out for delivery"
        ].includes(status);

    }).length;

    const completedOrders = orderList.filter(order => {

        const status = String(order.status || "").toLowerCase();

        return [
            "completed",
            "delivered"
        ].includes(status);

    }).length;


    const totalOrdersElement = document.getElementById("totalOrders");
    const pendingOrdersElement = document.getElementById("pendingOrders");
    const completedOrdersElement = document.getElementById("completedOrders");

    if (totalOrdersElement) {
        totalOrdersElement.textContent = totalOrders;
    }

    if (pendingOrdersElement) {
        pendingOrdersElement.textContent = pendingOrders;
    }

    if (completedOrdersElement) {
        completedOrdersElement.textContent = completedOrders;
    }


    // =====================================
    // MEMBERSHIP INFORMATION
    // =====================================

    const membership = getLocalData("foodpassMembership");

    if (membership && (membership.name || membership.planName)) {

        const membershipName =
            membership.name || membership.planName;

        const membershipNameElement = document.getElementById("membershipName");
        const membershipStatusElement = document.getElementById("membershipStatus");
        const membershipDescriptionElement = document.getElementById("membershipDescription");

        if (membershipNameElement) {
            membershipNameElement.textContent = membershipName;
        }

        if (membershipStatusElement) {
            membershipStatusElement.textContent =
                membership.status || "Active Membership";
        }

        if (membershipDescriptionElement) {
            membershipDescriptionElement.textContent =
                membership.description || "Enjoy your FoodPass membership benefits.";
        }

    }


    // =====================================
    // LOGOUT MODAL
    // =====================================

    if (logoutBtn && logoutModalElement && confirmLogout) {

        const logoutModal = new bootstrap.Modal(logoutModalElement);

        logoutBtn.addEventListener("click", function () {

            logoutModal.show();

        });


        confirmLogout.addEventListener("click", function () {

            // UPDATE LOGIN STATUS

            const profile = getLocalData("foodpassCustomerProfile");

            profile.isLoggedIn = false;

            localStorage.setItem(
                "foodpassCustomerProfile",
                JSON.stringify(profile)
            );


            // CLOSE MODAL

            logoutModal.hide();


            // REDIRECT TO LOGIN PAGE

            window.location.href = "index.html";

        });

    }


    // =====================================
    // CART COUNT
    // =====================================

    function updateCartCount() {

        const cart = getLocalData("foodpassCart", []);

        const cartList = Array.isArray(cart) ? cart : [];

        const totalQuantity = cartList.reduce(function (total, item) {

            return total + Number(item.quantity || 0);

        }, 0);

        const cartCount = document.getElementById("cartCount");

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

    }

    updateCartCount();


    // =====================================
    // NAVBAR CUSTOMER NAME
    // =====================================

    const navbarUserName = document.getElementById("navbarUserName");

    if (navbarUserName) {

        navbarUserName.textContent =
            customerProfile.fullName ||
            customerProfile.name ||
            "Guest";

    }

});
