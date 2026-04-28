// SIDEBAR NAVIGATION (CONNECT ALL PAGES)
// SIDEBAR NAVIGATION (CLEAN IF-ELSE STYLE)
const navItems = document.querySelectorAll('.nav li');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const page = item.getAttribute('data-page');

        if (page === 'dashboard') {
            window.location.href = 'dashboard.html';

        } else if (page === 'map') {
            window.location.href = 'visualslotmap.html';

        } else if (page === 'reservations') {
            window.location.href = 'reservation.html';

        } else if (page === 'payments') {
            window.location.href = 'payment.html';

        } else if (page === 'customers') {
            window.location.href = 'customer.html';

        } else if (page === 'manning') {
            window.location.href = 'manning.html';

        } else if (page === 'messages') {
            window.location.href = 'messages.html';

        } else if (page === 'search') {
            window.location.href = 'searchburial.html';

        } else if (page === 'analytics') {
            window.location.href = 'analytics.html';

        } else if (page === 'settings') {
            window.location.href = 'asettings.html';
        }
    });
});

const customers = [
{
    name: "Maria Santos",
    email: "maria.santos@email.com",
    phone: "+63 912 345 6789",
    lots: 1,
    spent: "₱150,000",
    status: "active",
    history: "Lot A-123 • ₱150,000"
},
{
    name: "Juan Dela Cruz",
    email: "juan@email.com",
    phone: "+63 923 456 7890",
    lots: 2,
    spent: "₱300,000",
    status: "active",
    history: "Lot B-456 • ₱300,000"
},
{
    name: "Rosa Garcia",
    email: "rosa@email.com",
    phone: "+63 934 567 8901",
    lots: 1,
    spent: "₱5,000",
    status: "pending",
    history: "Lot C-789 • ₱5,000"
},
{
    name: "Pedro Reyes",
    email: "pedro@email.com",
    phone: "+63 945 678 9012",
    lots: 0,
    spent: "₱0",
    status: "inactive",
    history: "No reservations"
},
{
    name: "Ana Lopez",
    email: "ana@email.com",
    phone: "+63 956 789 0123",
    lots: 1,
    spent: "₱200,000",
    status: "active",
    history: "Lot D-567 • ₱200,000"
}
];

const table = document.getElementById("customerTable");
const searchInput = document.getElementById("searchInput");

function renderTable(data){
    table.innerHTML = "";

    data.forEach((c, index) => {
        table.innerHTML += `
        <tr>
            <td>${c.name}</td>
            <td>${c.email}</td>
            <td>${c.phone}</td>
            <td>${c.lots}</td>
            <td>${c.spent}</td>
            <td><span class="cust-status ${c.status}">${c.status}</span></td>
            <td>
                <i class="fas fa-eye action-eye" onclick="viewCustomer(${index})"></i>
            </td>
        </tr>
        `;
    });
}

renderTable(customers);

// SEARCH
searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = customers.filter(c =>
        c.name.toLowerCase().includes(value) ||
        c.email.toLowerCase().includes(value) ||
        c.phone.toLowerCase().includes(value)
    );

    renderTable(filtered);
});

// MODAL
const modal = document.getElementById("customerModal");

function viewCustomer(i){
    const c = customers[i];

    document.getElementById("cName").innerText = c.name;
    document.getElementById("cEmail").innerText = c.email;
    document.getElementById("cPhone").innerText = c.phone;
    document.getElementById("cLots").innerText = c.lots;
    document.getElementById("cSpent").innerText = c.spent;
    document.getElementById("cHistory").innerText = c.history;

    modal.style.display = "flex";
}

// CLOSE
document.querySelector(".close-btn").onclick = () => modal.style.display = "none";
window.onclick = (e) => { if(e.target === modal) modal.style.display = "none"; };