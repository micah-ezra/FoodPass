
document.addEventListener("DOMContentLoaded", function () {

    const signupForm = document.getElementById("signupForm");

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");

    const signupMessage = document.getElementById("signupMessage");


    // =====================================
    // SHOW / HIDE PASSWORD
    // =====================================

    const passwordToggles = document.querySelectorAll(".password-toggle");

    passwordToggles.forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.getAttribute("data-target");
            const input = document.getElementById(targetId);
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


    // =====================================
    // SIGN UP VALIDATION
    // =====================================

    if (signupForm) {

        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const nameValue = fullName.value.trim();
            const emailValue = email.value.trim();
            const phoneValue = phone.value.trim();

            const passwordValue = password.value;
            const confirmValue = confirmPassword.value;

            signupMessage.textContent = "";
            signupMessage.className = "signup-message";


            // CHECK EMPTY FIELDS

            if (
                nameValue === "" ||
                emailValue === "" ||
                phoneValue === "" ||
                passwordValue === "" ||
                confirmValue === ""
            ) {

                showMessage("Please complete all fields.", "error");
                return;

            }


            // CHECK EMAIL

            if (!email.checkValidity()) {

                showMessage("Please enter a valid email address.", "error");
                email.focus();
                return;

            }


            // CHECK PHONE NUMBER

            const phonePattern = /^[0-9+\-\s()]{7,20}$/;

            if (!phonePattern.test(phoneValue)) {

                showMessage("Please enter a valid phone number.", "error");
                phone.focus();
                return;

            }


            // CHECK PASSWORD LENGTH

            if (passwordValue.length < 8) {

                showMessage("Password must be at least 8 characters.", "error");
                password.focus();
                return;

            }


            // CHECK PASSWORD MATCH

            if (passwordValue !== confirmValue) {

                showMessage("Passwords do not match.", "error");
                confirmPassword.focus();
                return;

            }


            // CHECK TERMS

            if (!terms.checked) {

                showMessage("Please agree to the Terms & Conditions.", "error");
                return;

            }


            // =====================================
            // SAVE CUSTOMER INFORMATION
            // =====================================

            const customerProfile = {
                fullName: nameValue,
                email: emailValue,
                phone: phoneValue,
                isLoggedIn: true
            };

            try {

                localStorage.setItem(
                    "foodpassCustomerProfile",
                    JSON.stringify(customerProfile)
                );

                showMessage(
                    "Account created successfully!",
                    "success"
                );

                // REDIRECT TO PROFILE PAGE

                setTimeout(function () {

                    window.location.href = "index.html";

                }, 1000);

            } catch (error) {

                showMessage(
                    "Unable to save account information. Please try again.",
                    "error"
                );

            }

        });

    }


    // =====================================
    // MESSAGE FUNCTION
    // =====================================

    function showMessage(message, type) {

        if (!signupMessage) return;

        signupMessage.textContent = message;
        signupMessage.className = "signup-message " + type;

    }


    // =====================================
    // TERMS AND CONDITIONS
    // =====================================

    const termsLink = document.getElementById("termsLink");

    if (termsLink) {

        termsLink.addEventListener("click", function (event) {

            event.preventDefault();

            alert("Please read and agree to the FoodPass Terms & Conditions.");

        });

    }

});
