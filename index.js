document.addEventListener("DOMContentLoaded", () => {
    const loggedInUser = localStorage.getItem("currentUser");

    const logoutBtn = document.getElementById("logoutBtn");

    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("currentUser");

        window.location.href = "login.html";
    });
});