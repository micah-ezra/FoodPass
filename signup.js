
document.addEventListener("DOMContentLoaded", function () {
    const signupForm = document.getElementById("signupForm");

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");

    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const terms = document.getElementById("terms");
    const termsLink = document.getElementById("termsLink");

    const signupMessage = document.getElementById("signupMessage");

    const passwordToggles = document.querySelectorAll(".password-toggle");

    passwordToggles.forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.getAttribute("data-target");
            const targetInput = document.getElementById(targetId);
            const icon = button.querySelector("i");

            if (!targetInput || !icon) return;

            if (targetInput.type === "password") {

                targetInput.type = "text";
                icon.classList.replace("bi-eye", "bi-eye-slash");

                button.setAttribute("aria-label", "Hide password");

            } else {

                targetInput.type = "password";
                icon.classList.replace("bi-eye-slash", "bi-eye");

                button.setAttribute("aria-label", "Show password");

            }

        });

    });

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get input values
        const fullNameValue = fullName.value.trim();
        const emailValue = email.value.trim().toLowerCase();
        const phoneValue = phone.value.trim();

        const passwordValue = password.value;
        const confirmPasswordValue = confirmPassword.value;

        // Clear previous message
        showMessage("", "");



        if (
            fullNameValue === "" ||
            emailValue === "" ||
            phoneValue === "" ||
            passwordValue === "" ||
            confirmPasswordValue === ""
        ) {

            showMessage("Please complete all fields.", "error");
            return;

        }

        if (!terms.checked) {

            showMessage(
                "Please agree to the Terms & Conditions.",
                "error"
            );

            return;

        }

        if (passwordValue.length < 8) {

            showMessage(
                "Password must contain at least 8 characters.",
                "error"
            );

            return;

        }

        if (passwordValue !== confirmPasswordValue) {

            showMessage(
                "Passwords do not match.",
                "error"
            );

            return;

        }


        let accounts = [];

        try {

            accounts = JSON.parse(
                localStorage.getItem("foodpassAccounts")
            ) || [];

            if (!Array.isArray(accounts)) {
                accounts = [];
            }

        } catch (error) {

            accounts = [];

        }


        const existingEmail = accounts.find(function (account) {

            return (
                (account.email || "").toLowerCase() === emailValue
            );

        });

        if (existingEmail) {

            showMessage(
                "This email is already registered. Please log in.",
                "error"
            );

            return;

        }

     

        function normalizePhone(number) {

            return number.replace(/[\s()-]/g, "");

        }

        const existingPhone = accounts.find(function (account) {

            return (
                normalizePhone(account.phone || "") ===
                normalizePhone(phoneValue)
            );

        });

        if (existingPhone) {

            showMessage(
                "This phone number is already registered.",
                "error"
            );

            return;

        }

       

        const newAccount = {

            fullName: fullNameValue,
            email: emailValue,
            phone: phoneValue,
            password: passwordValue

        };

        // Add new account to registered accounts
        accounts.push(newAccount);

        // Save accounts
        localStorage.setItem(
            "foodpassAccounts",
            JSON.stringify(accounts)
        );

     

        localStorage.setItem(
            "foodpassCustomerProfile",
            JSON.stringify({

                fullName: fullNameValue,
                email: emailValue,
                phone: phoneValue,
                isLoggedIn: false

            })
        );

   
        showMessage(
            "Account created successfully! Redirecting to login...",
            "success"
        );

        signupForm.reset();

        setTimeout(function () {

            window.location.href = "index.html";

        }, 1500);

    });


    function showMessage(message, type) {

        signupMessage.textContent = message;
        signupMessage.className = "signup-message " + type;

    }
    if (termsLink) {

        termsLink.addEventListener("click", function (event) {

            event.preventDefault();

            alert(
                "Please review the FoodPass Terms & Conditions before creating your account."
            );

        });

    }

});
