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
    settings: "asettings.html"
};

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const page = item.getAttribute('data-page');
        if (routes[page]) window.location.href = routes[page];
    });
});


// =======================
// TEAMS
// =======================
const teams = ["118","148","125","138","199","117","111","114","127"];
const startDate = new Date("2026-04-01");
const rotationDays = 3;


// =======================
// GET CURRENT TEAM
// =======================
function getCurrentTeam() {
    const today = new Date();
    today.setHours(0,0,0,0);

    const start = new Date(startDate);
    start.setHours(0,0,0,0);

    const diffDays = Math.floor((today - start) / (1000 * 60 * 60 * 24));
    const index = Math.floor(diffDays / rotationDays) % teams.length;

    return teams[index];
}


// =======================
// RENDER LIST
// =======================
function renderAgents() {
    const current = getCurrentTeam();
    const container = document.getElementById("agentList");

    container.innerHTML = "";

    teams.forEach(team => {
        const isScheduled = team === current;

        container.innerHTML += `
        <div class="agent-item">
            <div class="agent-info">
                <div class="agent-avatar">${team}</div>
                <div class="agent-details">Agent Team ${team}</div>
            </div>

            <span class="agent-status ${isScheduled ? "" : "inactive"}">
                ${isScheduled ? "Scheduled" : "Not Scheduled"}
            </span>
        </div>
        `;
    });
}


// INIT
document.addEventListener("DOMContentLoaded", () => {
    renderAgents();
    setInterval(renderAgents, 60000);
});