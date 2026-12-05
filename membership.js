
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // FOODPASS MEMBERSHIP DATA
    // =========================================

    const defaultMembership = {
        isSubscribed: false,
        points: 1250,
        vouchers: [
            {
                id: 1,
                title: "10% OFF Your Order",
                description: "Discount on your next food order.",
                status: "Available"
            },
            {
                id: 2,
                title: "₱50 OFF Voucher",
                description: "Get ₱50 off your next purchase.",
                status: "Available"
            },
            {
                id: 3,
                title: "Free Delivery Voucher",
                description: "Enjoy free delivery on an eligible order.",
                status: "Available"
            }
        ]
    };


    // =========================================
    // LOCAL STORAGE
    // =========================================

    function getMembershipData() {
        try {
            const savedData = JSON.parse(
                localStorage.getItem("foodpassMembership")
            );

            if (savedData) {
                return {
                    ...defaultMembership,
                    ...savedData,
                    vouchers: Array.isArray(savedData.vouchers)
                        ? savedData.vouchers
                        : defaultMembership.vouchers
                };
            }

        } catch (error) {
            console.error("Unable to load membership data:", error);
        }

        return { ...defaultMembership };
    }


    let membershipData = getMembershipData();


    function saveMembershipData() {
        localStorage.setItem(
            "foodpassMembership",
            JSON.stringify(membershipData)
        );
    }


    // =========================================
    // PAGE ELEMENTS
    // =========================================

    const pointsValue = document.getElementById("pointsValue");
    const pointsEquivalent = document.getElementById("pointsEquivalent");
    const voucherCount = document.getElementById("voucherCount");

    const subscribeBtn = document.getElementById("subscribeBtn");
    const membershipStatus = document.getElementById("membershipStatus");

    const confirmSubscribeBtn = document.getElementById("confirmSubscribeBtn");

    const voucherList = document.getElementById("voucherList");
    const noVouchers = document.getElementById("noVouchers");


    // Bootstrap modals
    const subscribeModalElement = document.getElementById("subscribeModal");
    const successModalElement = document.getElementById("successModal");

    const subscribeModal = new bootstrap.Modal(subscribeModalElement);
    const successModal = new bootstrap.Modal(successModalElement);


    // =========================================
    // DISPLAY REWARD INFORMATION
    // =========================================

    function updateRewards() {

        const availableVouchers = membershipData.vouchers.filter(
            voucher => voucher.status === "Available"
        );

        pointsValue.textContent = membershipData.points.toLocaleString();

        // 10 points = ₱1.00
        const pesoValue = membershipData.points / 10;

        pointsEquivalent.textContent = pesoValue.toLocaleString(
            "en-PH",
            {
                style: "currency",
                currency: "PHP"
            }
        );

        voucherCount.textContent = availableVouchers.length;

        renderVouchers();
    }


    // =========================================
    // DISPLAY VOUCHERS
    // =========================================

    function renderVouchers() {

        const availableVouchers = membershipData.vouchers.filter(
            voucher => voucher.status === "Available"
        );

        voucherList.innerHTML = "";

        if (availableVouchers.length === 0) {
            noVouchers.hidden = false;
            voucherList.hidden = true;
            return;
        }

        noVouchers.hidden = true;
        voucherList.hidden = false;

        availableVouchers.forEach(function (voucher) {

            const voucherItem = document.createElement("div");
            voucherItem.className = "voucher-item";

            const voucherInfo = document.createElement("div");
            voucherInfo.className = "voucher-info";

            const voucherIcon = document.createElement("div");
            voucherIcon.className = "voucher-icon";

            voucherIcon.innerHTML = '<i class="bi bi-ticket-perforated"></i>';

            const voucherText = document.createElement("div");

            const voucherTitle = document.createElement("h6");
            voucherTitle.textContent = voucher.title;

            const voucherDescription = document.createElement("p");
            voucherDescription.textContent = voucher.description;

            voucherText.appendChild(voucherTitle);
            voucherText.appendChild(voucherDescription);

            voucherInfo.appendChild(voucherIcon);
            voucherInfo.appendChild(voucherText);

            const voucherStatus = document.createElement("span");
            voucherStatus.className = "voucher-status";
            voucherStatus.textContent = voucher.status;

            voucherItem.appendChild(voucherInfo);
            voucherItem.appendChild(voucherStatus);

            voucherList.appendChild(voucherItem);

        });
    }


    // =========================================
    // MEMBERSHIP STATUS
    // =========================================

    function updateMembershipStatus() {

        if (membershipData.isSubscribed) {

            subscribeBtn.textContent = "Premium Member";
            subscribeBtn.classList.add("subscribed");
            subscribeBtn.disabled = true;

            membershipStatus.textContent =
                "You are currently a FoodPass Premium member.";

        } else {

            subscribeBtn.textContent = "Subscribe Now";
            subscribeBtn.classList.remove("subscribed");
            subscribeBtn.disabled = false;

            membershipStatus.textContent = "";
        }
    }


    // =========================================
    // OPEN SUBSCRIPTION MODAL
    // =========================================

    subscribeBtn.addEventListener("click", function () {

        if (membershipData.isSubscribed) {
            return;
        }

        subscribeModal.show();

    });


    // =========================================
    // CONFIRM SUBSCRIPTION
    // =========================================

    confirmSubscribeBtn.addEventListener("click", function () {

        if (membershipData.isSubscribed) {
            return;
        }

        // Demo subscription activation.
        // Connect this to your payment system before accepting real payments.

        membershipData.isSubscribed = true;

        saveMembershipData();

        updateMembershipStatus();

        subscribeModal.hide();

        successModal.show();

    });


    // =========================================
    // INITIALIZE PAGE
    // =========================================

    updateRewards();
    updateMembershipStatus();

});


document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // UPDATE CART COUNTER
    // =====================================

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