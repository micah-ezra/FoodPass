
document.addEventListener("DOMContentLoaded", function () {
    const branches = {

        "city-mall": {
            name: "City Mall Branch",
            location: "City Mall, Iloilo",
            address: "City Mall, Iloilo",
            distance: "0.6 km away",
            hours: "9:00 AM - 10:00 PM",
            image: "city-mall.jpg"
        },

        "university": {
            name: "University Branch",
            location: "University Area, Iloilo",
            address: "University Area, Iloilo",
            distance: "1.6 km away",
            hours: "8:00 AM - 8:00 PM",
            image: "university-branch.jpg"
        },

        "downtown": {
            name: "Downtown Branch",
            location: "Downtown Area, Iloilo",
            address: "Downtown Area, Iloilo",
            distance: "1.6 km away",
            hours: "8:00 AM - 8:00 PM",
            image: "downtown-branch.jpg"
        }

    };

    const urlParams = new URLSearchParams(
        window.location.search
    );

    const branchID = urlParams.get("branch");

    const branch = branches[branchID];


    if (!branch) {

        document.querySelector(".branch-content").innerHTML = `

            <div class="text-center py-5">

                <i class="bi bi-exclamation-circle"
                   style="font-size:50px;color:#ff7625;">
                </i>

                <h3 class="mt-3">Branch Not Found</h3>

                <p class="text-muted">
                    Please select a valid FoodPass branch.
                </p>

                <a href="branches.html"
                   class="btn btn-warning text-white">
                    Back to Branches
                </a>

            </div>

        `;

        return;
    }


    document.title = "FoodPass | " + branch.name;

    document.getElementById("branchName").textContent =
        branch.name;

    document.getElementById("branchLocation").innerHTML =
        '<i class="bi bi-geo-alt-fill"></i> ' +
        branch.location;

    document.getElementById("branchAddress").textContent =
        branch.address;

    document.getElementById("branchDistance").textContent =
        branch.distance;

    document.getElementById("branchHours").textContent =
        branch.hours;

    document.getElementById("branchImage").src =
        branch.image;


    const viewMenuButton = document.getElementById("viewBranchMenu");

    if (viewMenuButton) {

        viewMenuButton.href =
            "menu.html?branch=" + encodeURIComponent(branchID);

    }

    const cartCount = document.getElementById("cartCount");

    const cart = JSON.parse(
        localStorage.getItem("foodpassCart")
    ) || [];

    const totalQuantity = cart.reduce(function (total, item) {

        return total + Number(item.quantity || 0);

    }, 0);

    if (cartCount) {

        cartCount.textContent = totalQuantity;

    }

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