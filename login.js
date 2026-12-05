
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

                eyeIcon.classList.replace("bi-eye", "bi-eye-slash");

            } else {

                password.type = "password";

                eyeIcon.classList.replace("bi-eye-slash", "bi-eye");

            }

        });

    }


    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailValue = emailPhone.value.trim();
        const passwordValue = password.value.trim();

        // Clear previous message

        loginMessage.textContent = "";
        loginMessage.className = "login-message";


        // CHECK EMPTY FIELDS

        if (emailValue === "" || passwordValue === "") {

            showMessage(
                "Please complete all fields.",
                "error"
            );

            return;

        }


     

        // Get existing customer profile
        let customerProfile = JSON.parse(
            localStorage.getItem("foodpassCustomerProfile")
        ) || {};

        // Use the saved profile name if available.
        // Otherwise, use the email/phone as a temporary name.
        const userName = customerProfile.fullName ||
                         customerProfile.name ||
                         emailValue.split("@")[0];

        customerProfile = {
            ...customerProfile,
            fullName: userName,
            emailPhone: emailValue,
            isLoggedIn: true
        };

        // Save customer information
        localStorage.setItem(
            "foodpassCustomerProfile",
            JSON.stringify(customerProfile)
        );


    

        showMessage(
            "Login successful! Redirecting...",
            "success"
        );

        // Redirect to FoodPass Home Page

        setTimeout(function () {

            window.location.href = "home.html";

        }, 1000);

    });



    function showMessage(message, type) {

        loginMessage.textContent = message;

        loginMessage.className = "login-message " + type;

    }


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
