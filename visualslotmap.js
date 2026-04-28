// SIDEBAR NAVIGATION
const navItemsMap = document.querySelectorAll('.nav li');
navItemsMap.forEach(item => {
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
            window.location.href = 'searchbburial.html';

        } else if (page === 'analytics') {
            window.location.href = 'analytics.html';

        } else if (page === 'settings') {
            window.location.href = 'asettings.html';
        }
    });
});

// Highlight active page
const currentPageMap = 'map'; // This page
navItemsMap.forEach(item => {
    if(item.getAttribute('data-page') === currentPageMap){
        item.classList.add('active');
    } else {
        item.classList.remove('active');
    }
});

// LOGOUT
document.getElementById('logoutBtn').addEventListener('click', () => {
    alert('Logging out...');
});

// GENERATE SLOTS
function generateSlots(sectionId, count) {
    const container = document.getElementById(sectionId);
    container.innerHTML = ''; // Clear existing slots
    for(let i=1;i<=count;i++){
        const slot=document.createElement('div');
        slot.classList.add('slot');
        const statuses=['available','reserved','sold'];
        const status=statuses[Math.floor(Math.random()*statuses.length)];
        slot.classList.add(status);
        slot.title=`${sectionId} Slot ${i} - ${status}`;
        container.appendChild(slot);
    }
}

generateSlots('sectionA',50);
generateSlots('sectionB',50);

// FILTERS
document.getElementById('sectionFilter').addEventListener('change', filterSlots);
document.getElementById('statusFilter').addEventListener('change', filterSlots);

function filterSlots(){
    const sectionValue=document.getElementById('sectionFilter').value;
    const statusValue=document.getElementById('statusFilter').value;
    document.querySelectorAll('.slot').forEach(slot=>{
        const inA=slot.parentElement.id==='sectionA';
        const inB=slot.parentElement.id==='sectionB';
        const sectionMatch=(sectionValue==='all')||(sectionValue==='A'&&inA)||(sectionValue==='B'&&inB);
        const statusMatch=(statusValue==='all')||slot.classList.contains(statusValue);
        slot.style.display=(sectionMatch && statusMatch)?'block':'none';
    });
}

// EXPORT BUTTON
document.getElementById('exportBtn').addEventListener('click',()=>{
    alert('Exporting slot data...');
});