document.getElementById("forgotForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const newPassword = document.getElementById("newPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const userIndex = users.findIndex(user => user.email === email);

    if (userIndex !== -1) {
        
        users[userIndex].password = newPassword;
        
        localStorage.setItem("users", JSON.stringify(users));

        alert("Password reset successful! You can now log in.");
        
        window.location.href = "login.html";
    } else {
        alert("Email address not found!");
    }
});