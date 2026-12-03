
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;


    if (email === "" || password === "") {

        alert("Please enter email and password.");

        return;
    }


    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;
    }


    alert(
        "Login successful! 🎉\n\n" +
        "Welcome to Virtual Interview Practice."
    );



});


function togglePassword() {

    const password =
        document.getElementById("password");

    const button =
        document.querySelector(".show-password");


    if (password.type === "password") {

        password.type = "text";

        button.innerHTML = "🙈";

    } else {

        password.type = "password";

        button.innerHTML = "👁";
    }
}



function googleLogin() {

    alert(
        "Google Login will be connected here."
    );
}

