document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("branchSearch");
    const areaFilter = document.getElementById("areaFilter");
    const clearButton = document.getElementById("clearSearch");
    const branchCards = document.querySelectorAll(".branch-item");
    const branchCount = document.getElementById("branchCount");
    const noBranches = document.getElementById("noBranches");
    const cartCount = document.getElementById("cartCount");

    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem("foodpassCart")) || [];
        const total = cart.reduce(function (sum, item) {
            return sum + Number(item.quantity || 0);
        }, 0);

        if (cartCount) {
            cartCount.textContent = total;
        }
    }

    function filterBranches() {
        const searchValue = searchInput.value.toLowerCase().trim();
        const selectedArea = areaFilter.value;
        let visibleCount = 0;

        branchCards.forEach(function (card) {
            const branchName = card.dataset.name.toLowerCase();
            const branchLocation = card.dataset.location.toLowerCase();
            const branchArea = card.dataset.area;

            const matchesSearch =
                branchName.includes(searchValue) ||
                branchLocation.includes(searchValue);

            const matchesArea =
                selectedArea === "all" ||
                branchArea === selectedArea;

            const shouldShow = matchesSearch && matchesArea;
            card.classList.toggle("d-none", !shouldShow);

            if (shouldShow) {
                visibleCount++;
            }
        });

        branchCount.textContent = visibleCount;
        noBranches.classList.toggle("d-none", visibleCount !== 0);
    }

    searchInput.addEventListener("input", filterBranches);
    areaFilter.addEventListener("change", filterBranches);

    clearButton.addEventListener("click", function () {
        searchInput.value = "";
        areaFilter.value = "all";
        filterBranches();
        searchInput.focus();
    });

    updateCartCount();
    filterBranches();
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