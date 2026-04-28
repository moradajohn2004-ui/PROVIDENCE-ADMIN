// SIDEBAR NAVIGATION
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

// Highlight active page
const currentPage = 'dashboard';
navItems.forEach(item => {
    if(item.getAttribute('data-page') === currentPage){
        item.classList.add('active');
    } else {
        item.classList.remove('active');
    }
});

// LOGOUT
document.getElementById('logoutBtn').addEventListener('click', () => {
    alert('Logging out...');
});

// LINE CHART (Monthly Sales Trend)
new Chart(document.getElementById('lineChart'), {
    type: 'line',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets:[{
            label:'Sales',
            data:[40,35,50,45,55,48],
            borderColor:'#006647',       // elegant green
            backgroundColor:'rgba(0,102,71,0.2)', // soft green fill
            tension:0.4
        }]
    },
    options: {
        plugins: { legend: { labels: { color: '#006647', font: { size: 14 } } } },
        scales: {
            x: { ticks: { color: '#006647', font: { size: 13 } } },
            y: { ticks: { color: '#006647', font: { size: 13 } } }
        }
    }
});

// BAR CHART (Sales by Section)
new Chart(document.getElementById('barChart'), {
    type:'bar',
    data:{
        labels:['Section 1','Section 2','Section 3','Section 4','Section 5','Section 6','Section 7','Section 8','Section 9','Section 10','Section 11','Section 12','Section 13','Section 14','Section 15','Section 16'],
        datasets:[{
            label:'Sales per Section',
            data:[120,150,180,90,200,170,140,160,130,110,175,190,155,165,145,180],
            backgroundColor:'#006647',   // elegant green
            borderRadius:6
        }]
    },
    options:{
        responsive:true,
        plugins:{ legend:{ display:false } },
        scales:{
            x:{ ticks:{ maxRotation:45, minRotation:45, color:'#006647', font:{ size: 13 } } },
            y:{ ticks:{ color:'#006647', font:{ size: 13 } } }
        }
    }
});
