
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    const emailPhone = document.getElementById("emailPhone");
    const password = document.getElementById("password");

    const togglePassword = document.getElementById("togglePassword");
    const eyeIcon = document.getElementById("eyeIcon");

    const loginMessage = document.getElementById("loginMessage");

    const forgotPassword = document.getElementById("forgotPassword");

    const googleLogin = document.getElementById("googleLogin");
    const facebookLogin = document.getElementById("facebookLogin");

    if (togglePassword) {

        togglePassword.addEventListener("click", function () {

            if (password.type === "password") {

                password.type = "text";

                eyeIcon.classList.replace(
                    "bi-eye",
                    "bi-eye-slash"
                );

            } else {

                password.type = "password";

                eyeIcon.classList.replace(
                    "bi-eye-slash",
                    "bi-eye"
                );

            }

        });

    }

    
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailValue = emailPhone.value.trim();
        const passwordValue = password.value;

        // Clear previous message
        showMessage("", "");

        // =====================================
        // CHECK EMPTY FIELDS
        // =====================================

        if (emailValue === "" || passwordValue === "") {

            showMessage(
                "Please complete all fields.",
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


        const enteredIdentifier = emailValue.toLowerCase();

        function normalizePhone(number) {

            return number.replace(/[\s()-]/g, "");

        }

        const enteredPhone = normalizePhone(emailValue);

        // =====================================
        // FIND EXISTING ACCOUNT
        // =====================================

        const existingAccount = accounts.find(function (account) {

            const savedEmail = (account.email || "").toLowerCase();

            const savedPhone = normalizePhone(
                account.phone || ""
            );

            return (
                savedEmail === enteredIdentifier ||
                savedPhone === enteredPhone
            );

        });

  

        if (!existingAccount) {

            showMessage(
                "Account not found. Please sign up first.",
                "error"
            );

            return;

        }


        if (existingAccount.password !== passwordValue) {

            showMessage(
                "Incorrect password. Please try again.",
                "error"
            );

            return;

        }


        const customerProfile = {

            fullName: existingAccount.fullName,
            email: existingAccount.email,
            phone: existingAccount.phone,
            isLoggedIn: true

        };

        // Save logged-in customer
        localStorage.setItem(
            "foodpassCustomerProfile",
            JSON.stringify(customerProfile)
        );

        // Display success message
        showMessage(
            "Login successful! Redirecting...",
            "success"
        );

        // Redirect to homepage
        setTimeout(function () {

            window.location.href = "home.html";

        }, 1000);

    });

  

    function showMessage(message, type) {

        loginMessage.textContent = message;

        loginMessage.className = "login-message " + type;

    }

    // =====================================
    // FORGOT PASSWORD
    // =====================================

    if (forgotPassword) {

        forgotPassword.addEventListener("click", function (event) {

            event.preventDefault();

            alert(
                "Forgot your password? Please contact FoodPass support to reset your account."
            );

        });

    }

  

    if (googleLogin) {

        googleLogin.addEventListener("click", function () {

            alert("Google login will be available soon.");

        });

    }

 

    if (facebookLogin) {

        facebookLogin.addEventListener("click", function () {

            alert("Facebook login will be available soon.");

        });

    }

});
