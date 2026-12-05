
document.addEventListener("DOMContentLoaded", function () {
    const homeSearch = document.getElementById("homeSearch");
    const homeSearchBtn = document.getElementById("homeSearchBtn");

    const branchItems = document.querySelectorAll(".branch-item");
    const noBranches = document.getElementById("homeNoBranches");

    function searchBranches() {

        const searchValue = homeSearch.value
            .toLowerCase()
            .trim();

        let visibleBranches = 0;

        branchItems.forEach(function (branch) {

            const branchName = branch.dataset.name.toLowerCase();
            const branchLocation = branch.dataset.location.toLowerCase();
            const branchArea = branch.dataset.area.toLowerCase();

            const matches =
                branchName.includes(searchValue) ||
                branchLocation.includes(searchValue) ||
                branchArea.includes(searchValue);

            if (matches) {

                branch.classList.remove("d-none");
                visibleBranches++;

            } else {

                branch.classList.add("d-none");

            }

        });


        // Show or hide no-results message

        if (visibleBranches === 0) {

            noBranches.classList.remove("d-none");

        } else {

            noBranches.classList.add("d-none");

        }

    }


    if (homeSearchBtn) {

        homeSearchBtn.addEventListener("click", function () {

            searchBranches();

        });

    }



    if (homeSearch) {

        homeSearch.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

                searchBranches();

            }

        });


        // Live search while typing

        homeSearch.addEventListener("input", function () {

            searchBranches();

        });

    }



    if (homeSearch) {

        homeSearch.addEventListener("search", function () {

            searchBranches();

        });

    }



    const cartCount = document.getElementById("cartCount");

    if (cartCount) {

        // Default cart count

        cartCount.textContent = "0";

    }

    const navLinks = document.querySelectorAll(".food-navbar .nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (navLink) {

                navLink.classList.remove("active");

            });

            this.classList.add("active");

        });

    });



    branchItems.forEach(function (branch) {

        const branchName = branch.dataset.name;

        branch.addEventListener("mouseenter", function () {

            console.log("Viewing:", branchName);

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