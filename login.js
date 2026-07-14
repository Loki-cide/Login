document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(user => 
        user.email === email && 
        user.password === password
    );

    if(validUser){

        localStorage.setItem("loggedInUser", JSON.stringify(validUser));

        alert("Login Successful!");

        window.location.href = "index.html";

    } else {
        alert("Invalid Email or Password");
    }
});