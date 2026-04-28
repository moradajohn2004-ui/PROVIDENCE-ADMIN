// =======================
// SIDEBAR NAVIGATION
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

// Logout
document.getElementById('logoutBtn')
    .addEventListener('click', () => alert('Logging out...'));


// =======================
// RESERVATION DATA
// =======================
const data = [
    {name:"Maria Santos", lot:"A-123", section:"A", amount:5000, date:"2026-04-05", status:"pending", agent:"Agent 1"},
    {name:"Juan Dela Cruz", lot:"B-456", section:"B", amount:150000, date:"2026-04-03", status:"confirmed", agent:"Agent 2"},
    {name:"Rosa Garcia", lot:"C-789", section:"C", amount:5000, date:"2026-04-06", status:"pending", agent:"Agent 3"},
    {name:"Pedro Reyes", lot:"A-234", section:"A", amount:5000, date:"2026-03-28", status:"expired", agent:"Agent 1"},
    {name:"Ana Lopez", lot:"D-567", section:"D", amount:200000, date:"2026-04-01", status:"confirmed", agent:"Agent 4"},
];


// =======================
// SEARCH FUNCTION
// =======================
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
    renderTable(
        document.querySelector(".filter-buttons button.active").dataset.filter,
        searchInput.value.toLowerCase()
    );
});


// =======================
// RENDER TABLE
// =======================
const table = document.getElementById("tableBody");

function renderTable(filter = "all", search = "") {
    table.innerHTML = "";

    let counts = {pending:0, confirmed:0, expired:0};

    data.forEach((item, i) => {
        counts[item.status]++;

        const matchSearch =
            item.name.toLowerCase().includes(search) ||
            item.lot.toLowerCase().includes(search) ||
            item.agent.toLowerCase().includes(search);

        if ((filter === "all" || filter === item.status) && matchSearch) {
            table.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.lot}</td>
                <td>${item.section}</td>
                <td>₱${item.amount.toLocaleString()}</td>
                <td>${item.date}</td>
                <td>
                    <span class="status ${item.status}">
                        ${item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </span>
                </td>
                <td>${item.agent}</td>
                <td>
                    <i class="fas fa-eye action-eye" data-index="${i}"></i>
                </td>
            </tr>`;
        }
    });

    // Update counts
    document.getElementById("countAll").textContent = data.length;
    document.getElementById("countPending").textContent = counts.pending;
    document.getElementById("countConfirmed").textContent = counts.confirmed;
    document.getElementById("countExpired").textContent = counts.expired;

    attachEyeEvents();
}


// =======================
// FILTER BUTTONS
// =======================
document.querySelectorAll(".filter-buttons button").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-buttons button")
            .forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        renderTable(btn.dataset.filter, searchInput.value.toLowerCase());
    });
});



// =======================
// MODAL SYSTEM (EYE CLICK)
// =======================
const modal = document.getElementById("modal");
const modalInfo = document.getElementById("modalInfo");
const approveBtn = document.getElementById("approveBtn");
const rejectBtn = document.getElementById("rejectBtn");
const closeModal = document.getElementById("closeModal");

let selectedIndex = null;


// 👉 EYE CLICK FUNCTION
function attachEyeEvents(){
    document.querySelectorAll(".action-eye").forEach(eye=>{
        eye.addEventListener("click", ()=>{
            selectedIndex = eye.dataset.index;
            const item = data[selectedIndex];

            modalInfo.textContent =
                `Reservation for ${item.name} (${item.lot}) is currently "${item.status}".`;

            modal.style.display = "flex";
        });
    });
}


// =======================
// APPROVE / REJECT (INSIDE MODAL)
// =======================
approveBtn.addEventListener("click", () => {
    if (selectedIndex !== null) {
        data[selectedIndex].status = "confirmed";
        renderTable(document.querySelector(".filter-buttons button.active").dataset.filter);
        modal.style.display = "none";
    }
});

rejectBtn.addEventListener("click", () => {
    if (selectedIndex !== null) {
        data[selectedIndex].status = "expired";
        renderTable(document.querySelector(".filter-buttons button.active").dataset.filter);
        modal.style.display = "none";
    }
});


// =======================
// CLOSE MODAL
// =======================
closeModal.addEventListener("click", () => modal.style.display = "none");

window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});


// =======================
// INITIAL LOAD
// =======================
renderTable();