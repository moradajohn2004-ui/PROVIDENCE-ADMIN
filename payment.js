// NAVIGATION
document.querySelectorAll('.nav li').forEach(item => {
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

// LOGOUT
document.getElementById('logoutBtn').addEventListener('click', () => {
    alert('Logging out...');
});

// MODAL
const modal = document.getElementById("paymentModal");

let currentIndex = null;
let currentFilter = "all";
let currentSearch = "";

// DATA
const payments = [
    {
        name:"Maria Santos",
        lot:"A-123",
        amount:"₱5,000",
        type:"Installment",
        ref:"GC123456789",
        date:"2026-04-05",
        status:"pending",
        screenshot:"gcash1.jpg"
    },
    {
        name:"Juan Dela Cruz",
        lot:"B-456",
        amount:"₱150,000",
        type:"Full Payment",
        ref:"GC987654321",
        date:"2026-04-03",
        status:"verified",
        screenshot:"gcash2.jpg"
    },
    {
        name:"Rosa Garcia",
        lot:"C-789",
        amount:"₱5,000",
        type:"Installment",
        ref:"GC555666777",
        date:"2026-04-06",
        status:"pending",
        screenshot:"gcash3.jpg"
    },
    {
        name:"Pedro Reyes",
        lot:"A-234",
        amount:"₱5,000",
        type:"Installment",
        ref:"GC111222333",
        date:"2026-04-02",
        status:"rejected",
        screenshot:"gcash4.jpg"
    },
    {
        name:"Ana Lopez",
        lot:"D-567",
        amount:"₱200,000",
        type:"Full Payment",
        ref:"GC888999000",
        date:"2026-04-01",
        status:"verified",
        screenshot:"gcash5.jpg"
    }
];

// TABLE LOAD (UPDATED WITH SEARCH)
function loadTable(filter="all", search="") {
    currentFilter = filter;
    currentSearch = search;

    const table = document.getElementById("paymentTable");
    table.innerHTML = "";

    payments.forEach((p, i) => {

        if(filter !== "all" && p.status !== filter) return;

        if (
            !p.name.toLowerCase().includes(search.toLowerCase()) &&
            !p.lot.toLowerCase().includes(search.toLowerCase()) &&
            !p.ref.toLowerCase().includes(search.toLowerCase())
        ) return;

        table.innerHTML += `
        <tr>
            <td>${p.name}</td>
            <td>${p.lot}</td>
            <td>${p.amount}</td>
            <td>${p.type}</td>
            <td>${p.ref}</td>
            <td>${p.date}</td>
            <td><span class="pay-status ${p.status}">${p.status}</span></td>
            <td><i class="fas fa-eye action-eye" onclick="openModal(${i})"></i></td>
        </tr>
        `;
    });
}

loadTable();

// FILTER
document.querySelectorAll('.payment-filters button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.payment-filters button')
        .forEach(b => b.classList.remove('active'));

        btn.classList.add('active');
        loadTable(btn.dataset.filter, currentSearch);
    });
});

// ✅ SEARCH FUNCTION
document.getElementById("searchInput").addEventListener("input", function () {
    loadTable(currentFilter, this.value);
});

// OPEN MODAL
function openModal(i){
    currentIndex = i;
    const p = payments[i];

    document.getElementById("mCustomer").innerText = p.name;
    document.getElementById("mLot").innerText = p.lot;
    document.getElementById("mAmount").innerText = p.amount;
    document.getElementById("mRef").innerText = p.ref;
    document.getElementById("mDate").innerText = p.date;

    const actions = document.querySelector(".modal-actions");

    actions.innerHTML = "";

    if(p.status === "pending"){
        actions.innerHTML = `
            <button class="btn-confirm" onclick="approve()">Accept</button>
            <button class="btn-reject" onclick="reject()">Reject</button>
        `;
    } else {
        actions.innerHTML = `<p style="color:gray;">No actions available</p>`;
    }

    modal.style.display = "flex";
}

// APPROVE
function approve(){
    payments[currentIndex].status = "verified";
    loadTable(currentFilter, currentSearch);
    closePaymentModal();
}

// REJECT
function reject(){
    payments[currentIndex].status = "rejected";
    loadTable(currentFilter, currentSearch);
    closePaymentModal();
}

// CLOSE
function closePaymentModal(){
    modal.style.display = "none";
}

window.onclick = (e) => {
    if(e.target === modal){
        closePaymentModal();
    }
};