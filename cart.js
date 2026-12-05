document.addEventListener("DOMContentLoaded", function () {
    const cartItemsContainer = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");
    const cartCount = document.getElementById("cartCount");
    const cartItemCount = document.getElementById("cartItemCount");
    const summaryItemCount = document.getElementById("summaryItemCount");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartTotal = document.getElementById("cartTotal");
    const clearCartButton = document.getElementById("clearCartButton");
    const checkoutButton = document.getElementById("checkoutButton");
    const selectAllCheckbox = document.getElementById("selectAllCartItems");

   
    function getCart() {
        try {
            const savedCart = JSON.parse(localStorage.getItem("foodpassCart")) || [];
            return Array.isArray(savedCart) ? savedCart : [];
        } catch (error) {
            console.error("Unable to read FoodPass cart:", error);
            return [];
        }
    }

    let cart = getCart();

    // All items are selected by default when the cart first loads.
    let selectedItems = new Set(cart.map(function (item, index) {
        return index;
    }));

    function formatPrice(price) {
        return "₱" + Number(price || 0).toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function getSelectedItems() {
        return cart.filter(function (item, index) {
            return selectedItems.has(index);
        });
    }

    function getSelectedQuantity() {
        return getSelectedItems().reduce(function (total, item) {
            return total + Math.max(0, Number(item.quantity) || 0);
        }, 0);
    }

    function getSelectedSubtotal() {
        return getSelectedItems().reduce(function (total, item) {
            return total + (Number(item.price) || 0) * (Number(item.quantity) || 0);
        }, 0);
    }

    function saveCart() {
        localStorage.setItem("foodpassCart", JSON.stringify(cart));
        renderCart();
    }

    function updateCartSummary() {
        const totalQuantity = cart.reduce(function (total, item) {
            return total + Math.max(0, Number(item.quantity) || 0);
        }, 0);

        const selectedQuantity = getSelectedQuantity();
        const selectedSubtotal = getSelectedSubtotal();
        const selectedCount = getSelectedItems().length;

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

        if (cartItemCount) {
            cartItemCount.textContent = totalQuantity;
        }

        if (summaryItemCount) {
            summaryItemCount.textContent =
                selectedCount + " item(s) · " + selectedQuantity + " qty";
        }

        if (cartSubtotal) {
            cartSubtotal.textContent = formatPrice(selectedSubtotal);
        }

        if (cartTotal) {
            cartTotal.textContent = formatPrice(selectedSubtotal);
        }

        if (checkoutButton) {
            checkoutButton.disabled = selectedCount === 0;
            checkoutButton.innerHTML = selectedCount > 0
                ? 'Checkout Selected (' + selectedCount + ') <i class="bi bi-arrow-right"></i>'
                : 'Select items to checkout <i class="bi bi-arrow-right"></i>';
        }

        if (selectAllCheckbox) {
            selectAllCheckbox.checked =
                cart.length > 0 && selectedItems.size === cart.length;

            selectAllCheckbox.indeterminate =
                selectedItems.size > 0 && selectedItems.size < cart.length;

            selectAllCheckbox.disabled = cart.length === 0;
        }
    }

    function createCartItem(item, index) {
        const quantity = Math.max(1, Number(item.quantity) || 1);
        const price = Number(item.price) || 0;
        const lineTotal = price * quantity;
        const itemName = item.name || "Food Item";
        const branchName = item.branchName || "Branch not specified";
        const branchLocation = item.branchLocation || "";
        const imageSource = item.image || "";

        const article = document.createElement("article");
        article.className = "cart-item";
        article.dataset.index = index;
        article.classList.toggle("is-unselected", !selectedItems.has(index));

        // Item selection checkbox
        const selectionWrapper = document.createElement("label");
        selectionWrapper.className = "cart-item-select";
        selectionWrapper.setAttribute(
            "aria-label",
            "Select " + itemName + " for checkout"
        );

        const selectionCheckbox = document.createElement("input");
        selectionCheckbox.type = "checkbox";
        selectionCheckbox.className = "cart-item-checkbox";
        selectionCheckbox.dataset.index = index;
        selectionCheckbox.checked = selectedItems.has(index);
        selectionCheckbox.setAttribute(
            "aria-label",
            "Select " + itemName
        );

        selectionWrapper.appendChild(selectionCheckbox);

        // Item image
        const imageWrapper = document.createElement("div");
        imageWrapper.className = "cart-item-image";

        const image = document.createElement("img");
        image.src = imageSource;
        image.alt = itemName;
        image.loading = "lazy";

        image.onerror = function () {
            imageWrapper.innerHTML =
                '<div class="cart-image-fallback"><i class="bi bi-egg-fried"></i></div>';
        };

        imageWrapper.appendChild(image);

        // Item information
        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h5");
        name.textContent = itemName;

        const branch = document.createElement("span");
        branch.className = "cart-item-branch";
        branch.innerHTML = '<i class="bi bi-geo-alt-fill"></i> ';

        branch.appendChild(document.createTextNode(
            branchLocation
                ? branchName + " · " + branchLocation
                : branchName
        ));

        const unitPrice = document.createElement("div");
        unitPrice.className = "cart-item-price";
        unitPrice.textContent = formatPrice(price);

        info.appendChild(name);
        info.appendChild(branch);
        info.appendChild(unitPrice);

        // Quantity controls
        const controls = document.createElement("div");
        controls.className = "cart-item-controls";

        const quantityControl = document.createElement("div");
        quantityControl.className = "quantity-control";

        const decreaseButton = document.createElement("button");
        decreaseButton.type = "button";
        decreaseButton.className = "decrease-quantity";
        decreaseButton.dataset.index = index;
        decreaseButton.setAttribute("aria-label", "Decrease quantity");
        decreaseButton.innerHTML = '<i class="bi bi-dash-lg"></i>';
        decreaseButton.disabled = quantity <= 1;

        const quantityValue = document.createElement("span");
        quantityValue.className = "quantity-value";
        quantityValue.textContent = quantity;

        const increaseButton = document.createElement("button");
        increaseButton.type = "button";
        increaseButton.className = "increase-quantity";
        increaseButton.dataset.index = index;
        increaseButton.setAttribute("aria-label", "Increase quantity");
        increaseButton.innerHTML = '<i class="bi bi-plus-lg"></i>';

        quantityControl.appendChild(decreaseButton);
        quantityControl.appendChild(quantityValue);
        quantityControl.appendChild(increaseButton);

        // Remove button
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-item-btn";
        removeButton.dataset.index = index;
        removeButton.setAttribute(
            "aria-label",
            "Remove " + itemName + " from cart"
        );
        removeButton.title = "Remove item";
        removeButton.innerHTML = '<i class="bi bi-trash3"></i>';

        controls.appendChild(quantityControl);
        controls.appendChild(removeButton);

        // Item total
        const lineTotalElement = document.createElement("div");
        lineTotalElement.className = "cart-item-line-total";
        lineTotalElement.textContent = "Total: " + formatPrice(lineTotal);

        const infoAndTotal = document.createElement("div");
        infoAndTotal.appendChild(info);
        infoAndTotal.appendChild(lineTotalElement);

        article.appendChild(selectionWrapper);
        article.appendChild(imageWrapper);
        article.appendChild(infoAndTotal);
        article.appendChild(controls);

        return article;
    }
    function renderCart() {
        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
            emptyCart.classList.remove("d-none");
            cartItemsContainer.classList.add("d-none");

            clearCartButton.disabled = true;
            clearCartButton.style.opacity = ".5";

        } else {
            emptyCart.classList.add("d-none");
            cartItemsContainer.classList.remove("d-none");

            clearCartButton.disabled = false;
            clearCartButton.style.opacity = "1";

            cart.forEach(function (item, index) {
                cartItemsContainer.appendChild(
                    createCartItem(item, index)
                );
            });
        }

        updateCartSummary();
    }

   

    cartItemsContainer.addEventListener("change", function (event) {

        if (!event.target.classList.contains("cart-item-checkbox")) {
            return;
        }

        const index = Number(event.target.dataset.index);

        if (event.target.checked) {
            selectedItems.add(index);
        } else {
            selectedItems.delete(index);
        }

        renderCart();
    });

  

    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener("change", function () {

            selectedItems.clear();

            if (selectAllCheckbox.checked) {
                cart.forEach(function (item, index) {
                    selectedItems.add(index);
                });
            }

            renderCart();
        });
    }

   
    cartItemsContainer.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) {
            return;
        }

        const index = Number(button.dataset.index);

        if (!Number.isInteger(index) || !cart[index]) {
            return;
        }

        // Increase quantity
        if (button.classList.contains("increase-quantity")) {
            cart[index].quantity =
                (Number(cart[index].quantity) || 1) + 1;

            saveCart();
        }

        // Decrease quantity
        if (button.classList.contains("decrease-quantity")) {
            const currentQuantity = Number(cart[index].quantity) || 1;

            if (currentQuantity > 1) {
                cart[index].quantity = currentQuantity - 1;
                saveCart();
            }
        }

        // Remove item
        if (button.classList.contains("remove-item-btn")) {
            cart.splice(index, 1);

            // Shift selected indexes after removing an item.
            const updatedSelection = new Set();

            selectedItems.forEach(function (selectedIndex) {

                if (selectedIndex < index) {
                    updatedSelection.add(selectedIndex);

                } else if (selectedIndex > index) {
                    updatedSelection.add(selectedIndex - 1);
                }

            });

            selectedItems = updatedSelection;

            saveCart();
        }
    });

    clearCartButton.addEventListener("click", function () {

        if (cart.length === 0) {
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to remove all items from your cart?"
        );

        if (confirmed) {
            cart = [];
            selectedItems.clear();
            saveCart();
        }
    });

   

    if (checkoutButton) {
        checkoutButton.addEventListener("click", function () {

            const selectedCartItems = getSelectedItems();

            if (selectedCartItems.length === 0) {
                window.alert("Please select at least one item to checkout.");
                return;
            }

            // Create a separate copy so the cart remains unchanged
            // until the customer completes the checkout process.
            const orderItems = selectedCartItems.map(function (item) {

                return Object.assign({}, item, {
                    quantity: Math.max(1, Number(item.quantity) || 1),
                    price: Number(item.price) || 0
                });

            });

            // Save selected items for the checkout page.
            localStorage.setItem(
                "foodpassCheckout",
                JSON.stringify(orderItems)
            );

            // Do not create an order or remove cart items here.
            // Those actions happen after the customer presses Pay Now.
            window.location.href = "checkout.html";
        });
    }


    window.addEventListener("storage", function (event) {

        if (event.key === "foodpassCart") {

            cart = getCart();

            selectedItems = new Set(cart.map(function (item, index) {
                return index;
            }));

            renderCart();
        }
    });


    renderCart();

});




document.addEventListener("DOMContentLoaded", function () {

    const navbarUserName = document.getElementById("navbarUserName");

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