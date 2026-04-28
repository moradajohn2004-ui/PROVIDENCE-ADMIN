// NAVIGATION
const navItems = document.querySelectorAll('.nav li');

const routes = {
    dashboard: "dashboard.html",
    map: "visualslotmap.html",
    reservations: "reservation.html",
    payments: "payment.html",
    customers: "customer.html",
    manning: "manning.html",
    messages: "messages.html",
    search: "searchburial.html",
    analytics: "analytics.html",
    asettings: "asettings.html"
};

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const page = item.getAttribute('data-page');
        if (routes[page]) window.location.href = routes[page];
    });
});


// =======================
// SAVE SETTINGS
// =======================
function saveSettings() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const currentPass = document.getElementById("currentPassword").value;
    const newPass = document.getElementById("newPassword").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    if (!name || !email) {
        alert("Please fill in all required fields.");
        return;
    }

    if (newPass || confirmPass) {
        if (newPass !== confirmPass) {
            alert("Passwords do not match.");
            return;
        }
    }

    // (Optional) Save locally
    localStorage.setItem("user_name", name);
    localStorage.setItem("user_email", email);

    alert("Settings saved successfully!");
}


// =======================
// LOAD SAVED DATA
// =======================
document.addEventListener("DOMContentLoaded", () => {
    const savedName = localStorage.getItem("user_name");
    const savedEmail = localStorage.getItem("user_email");

    if (savedName) document.getElementById("name").value = savedName;
    if (savedEmail) document.getElementById("email").value = savedEmail;
});