document.addEventListener("DOMContentLoaded", function () {
    const menuSearch = document.getElementById("menuSearch");
    const clearSearch = document.getElementById("clearSearch");
    const branchSelect = document.getElementById("branchSelect");
    const categoryButtons = document.querySelectorAll(".category-btn");
    const menuProducts = document.getElementById("menuProducts");
    const noProducts = document.getElementById("noProducts");

    const cartCount = document.getElementById("cartCount");
    const cartNotification = document.getElementById("cartNotification");
    const cartMessage = document.getElementById("cartMessage");

    const orderModalElement = document.getElementById("orderModal");
    const orderModal = new bootstrap.Modal(orderModalElement);
    const orderFoodImage = document.getElementById("orderFoodImage");
    const orderFoodName = document.getElementById("orderFoodName");
    const orderFoodPrice = document.getElementById("orderFoodPrice");
    const orderFoodBranch = document.getElementById("orderFoodBranch");
    const orderQuantity = document.getElementById("orderQuantity");
    const orderSubtotal = document.getElementById("orderSubtotal");
    const decreaseQuantity = document.getElementById("decreaseQuantity");
    const increaseQuantity = document.getElementById("increaseQuantity");
    const confirmAddToCart = document.getElementById("confirmAddToCart");

    const branches = {
        "city-mall": {
            name: "City Mall Branch",
            location: "City Mall"
        },
        "university": {
            name: "University Branch",
            location: "University Area"
        },
        "downtown": {
            name: "Downtown Branch",
            location: "Downtown"
        }
    };

    let selectedCategory = "All";
    let selectedFood = null;
    let quantity = 1;
    let notificationTimer;

    let cart = JSON.parse(localStorage.getItem("foodpassCart")) || [];

    const additionalFoods = [
        {
            name: "Spicy Chicken Burger",
            category: "Burgers",
            description: "Crispy chicken fillet with spicy house sauce.",
            price: 169,
            image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&auto=format&fit=crop",
            branches: ["city-mall", "university"]
        },
        {
            name: "BBQ Bacon Burger",
            category: "Burgers",
            description: "Beef patty topped with smoky barbecue sauce and bacon.",
            price: 199,
            image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600&auto=format&fit=crop",
            branches: ["downtown"]
        },
        {
            name: "Beef Teriyaki Bowl",
            category: "Meals",
            description: "Savory teriyaki beef served with steamed rice.",
            price: 189,
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop",
            branches: ["city-mall", "downtown"]
        },
        {
            name: "Tuna Pesto Pasta",
            category: "Meals",
            description: "Creamy pesto pasta topped with tuna and herbs.",
            price: 175,
            image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&auto=format&fit=crop",
            branches: ["university"]
        },
        {
            name: "Mango Yakult",
            category: "Drinks",
            description: "A cool and fruity mango drink with a creamy finish.",
            price: 95,
            image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600&auto=format&fit=crop",
            branches: ["university", "downtown"]
        },
        {
            name: "Brownie Sundae",
            category: "Desserts",
            description: "Warm chocolate brownie served with vanilla ice cream.",
            price: 135,
            image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop",
            branches: ["city-mall"]
        }
    ];

    function formatPrice(price) {
        return "₱" + Number(price).toFixed(2);
    }

    function branchNames(branchIds) {
        return branchIds.map(function (id) {
            return branches[id].location;
        }).join(" · ");
    }

    function createFoodCard(food) {
        const col = document.createElement("div");
        col.className = "col-6 col-md-4 col-lg-3 product-item";
        col.dataset.category = food.category;
        col.dataset.name = food.name;
        col.dataset.branches = food.branches.join(",");

        col.innerHTML = `
            <div class="food-card">
                <div class="food-image">
                    <img src="${food.image}" alt="${food.name}" loading="lazy">
                </div>
                <div class="food-details">
                    <span class="food-category">${food.category}</span>
                    <h5>${food.name}</h5>
                    <p>${food.description}</p>
                    <span class="food-location">
                        <i class="bi bi-geo-alt-fill"></i> ${branchNames(food.branches)}
                    </span>
                    <div class="food-bottom">
                        <h6>₱${food.price.toFixed(2)}</h6>
                        <button class="add-cart-btn"
                            data-name="${food.name}"
                            data-price="${food.price}"
                            aria-label="Add ${food.name} to cart">
                            <i class="bi bi-plus-lg"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        menuProducts.appendChild(col);
    }

    additionalFoods.forEach(createFoodCard);


    const params = new URLSearchParams(window.location.search);
    const requestedBranch = params.get("branch");

    if (requestedBranch && branches[requestedBranch]) {
        branchSelect.value = requestedBranch;
    }

    function getAvailableBranches(product) {
        return (product.dataset.branches || "")
            .split(",")
            .filter(function (id) {
                return branches[id];
            });
    }

    function filterProducts() {
        const searchValue = menuSearch.value.toLowerCase().trim();
        const selectedBranch = branchSelect.value;
        let visibleProducts = 0;

        menuProducts.querySelectorAll(".product-item").forEach(function (product) {
            const productName = (product.dataset.name || "").toLowerCase();
            const productCategory = product.dataset.category;
            const availableBranches = getAvailableBranches(product);

            const matchesCategory =
                selectedCategory === "All" ||
                productCategory === selectedCategory;

            const matchesSearch = productName.includes(searchValue);

            const matchesBranch =
                selectedBranch === "all" ||
                availableBranches.includes(selectedBranch);

            const shouldShow = matchesCategory && matchesSearch && matchesBranch;

            product.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                visibleProducts++;
            }
        });

        noProducts.style.display = visibleProducts === 0 ? "block" : "none";
        clearSearch.style.display = searchValue !== "" ? "block" : "none";

        const heading = document.querySelector(".section-header h4");
        const description = document.querySelector(".section-header p");

        if (selectedBranch === "all") {
            heading.textContent = "Popular Choices";
            description.textContent = "Customer favorites available across our branches.";
        } else {
            heading.textContent = branches[selectedBranch].name + " Menu";
            description.textContent = "Showing only food available at " + branches[selectedBranch].location + ".";
        }
    }

    branchSelect.addEventListener("change", filterProducts);

    categoryButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            categoryButtons.forEach(function (category) {
                category.classList.remove("active");
            });

            button.classList.add("active");
            selectedCategory = button.dataset.category;
            filterProducts();
        });
    });

    menuSearch.addEventListener("input", filterProducts);

    clearSearch.addEventListener("click", function () {
        menuSearch.value = "";
        filterProducts();
        menuSearch.focus();
    });

   
    function updateCartCount() {
        const totalQuantity = cart.reduce(function (total, item) {
            return total + Number(item.quantity || 0);
        }, 0);

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }
    }

    updateCartCount();

   

    menuProducts.addEventListener("click", function (event) {
        const button = event.target.closest(".add-cart-btn");

        if (!button) {
            return;
        }

        const foodCard = button.closest(".food-card");
        const product = button.closest(".product-item");
        const image = foodCard.querySelector(".food-image img");
        const availableBranches = getAvailableBranches(product);

        selectedFood = {
            name: button.dataset.name,
            price: Number(button.dataset.price),
            image: image.src,
            branches: availableBranches
        };

        // If a branch is already selected, use it.
        // Otherwise, let the customer choose from available branches.
        orderFoodBranch.innerHTML = "";

        availableBranches.forEach(function (branchId) {
            const option = document.createElement("option");
            option.value = branchId;
            option.textContent = branches[branchId].name + " — " + branches[branchId].location;
            orderFoodBranch.appendChild(option);
        });

        if (branchSelect.value !== "all" &&
            availableBranches.includes(branchSelect.value)) {
            orderFoodBranch.value = branchSelect.value;
        }

        quantity = 1;
        orderFoodImage.src = selectedFood.image;
        orderFoodImage.alt = selectedFood.name;
        orderFoodName.textContent = selectedFood.name;
        orderFoodPrice.textContent = formatPrice(selectedFood.price);

        updateOrderDetails();
        orderModal.show();
    });

   
    function updateOrderDetails() {
        orderQuantity.textContent = quantity;
        orderSubtotal.textContent = formatPrice(selectedFood.price * quantity);
        decreaseQuantity.disabled = quantity <= 1;
    }

    decreaseQuantity.addEventListener("click", function () {
        if (quantity > 1) {
            quantity--;
            updateOrderDetails();
        }
    });

    increaseQuantity.addEventListener("click", function () {
        quantity++;
        updateOrderDetails();
    });

    

    confirmAddToCart.addEventListener("click", function () {
        if (!selectedFood || !selectedFood.name || selectedFood.price <= 0) {
            return;
        }

        const selectedBranchId = orderFoodBranch.value;
        const selectedBranch = branches[selectedBranchId];

        if (!selectedBranch) {
            return;
        }

   
        const existingItem = cart.find(function (item) {
            return item.name === selectedFood.name &&
                item.branchId === selectedBranchId;
        });

        if (existingItem) {
            existingItem.quantity = Number(existingItem.quantity) + quantity;
        } else {
            cart.push({
                name: selectedFood.name,
                price: selectedFood.price,
                image: selectedFood.image,
                quantity: quantity,
                branchId: selectedBranchId,
                branchName: selectedBranch.name,
                branchLocation: selectedBranch.location
            });
        }

        localStorage.setItem("foodpassCart", JSON.stringify(cart));
        updateCartCount();
        orderModal.hide();
        showCartNotification(selectedFood.name, quantity, selectedBranch.name);
    });


    function showCartNotification(foodName, addedQuantity, branchName) {
        cartMessage.textContent =
            addedQuantity + " × " + foodName + " added for " + branchName + "!";

        cartNotification.classList.add("show");
        clearTimeout(notificationTimer);

        notificationTimer = setTimeout(function () {
            cartNotification.classList.remove("show");
        }, 2800);
    }

  

    filterProducts();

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