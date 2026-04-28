// =======================
// NAVIGATION (same sa manning)
// =======================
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
    settings: "asettings.html"
};

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const page = item.getAttribute('data-page');
        if (routes[page]) {
            window.location.href = routes[page];
        }
    });
});


// =======================
// SAMPLE DATA (replace with DB later)
// =======================
const burialData = [
    { id: "PMP-001", name: "Juan Dela Cruz", location: "Block A - Lot 12", status: "occupied" },
    { id: "PMP-002", name: "Maria Santos", location: "Block B - Lot 5", status: "reserved" },
    { id: "PMP-003", name: "Pedro Reyes", location: "Block C - Lot 2", status: "available" }
];


// =======================
// SEARCH FUNCTION
// =======================
function searchBurial() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const container = document.getElementById("resultContainer");

    container.innerHTML = "";

    const results = burialData.filter(item =>
        item.id.toLowerCase().includes(input) ||
        item.name.toLowerCase().includes(input)
    );

    if (results.length === 0) {
        container.innerHTML = "<p>No records found.</p>";
        return;
    }

    results.forEach(data => {

        let statusClass = "";
        if (data.status === "available") statusClass = "status-available";
        if (data.status === "reserved") statusClass = "status-reserved";
        if (data.status === "occupied") statusClass = "status-occupied";

        const card = document.createElement("div");
        card.className = "result-card";

        card.innerHTML = `
            <h3>${data.name}</h3>
            <p><strong>ID:</strong> ${data.id}</p>
            <p><strong>Location:</strong> ${data.location}</p>
            <p><strong>Status:</strong> 
                <span class="status-badge ${statusClass}">
                    ${data.status}
                </span>
            </p>
        `;

        container.appendChild(card);
    });
}


// =======================
// AUTO SEARCH (optional UX boost)
// =======================
document.getElementById("searchInput").addEventListener("input", searchBurial);