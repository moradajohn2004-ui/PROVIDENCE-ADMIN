// NAVIGATION (same logic ng dashboard mo)
const navItems = document.querySelectorAll('.nav li');

const routes = {
    dashboard: "dashboard.html",
    map: "visualslotmap.html",
    reservations: "reservation.html",
    payments: "payment.html",
    customers: "customer.html",
    manning: "manning.html",
    search: "searchburial.html",
    analytics: "analytics.html",
    settings: "asettings.html"
};

navItems.forEach(item => {
    item.addEventListener("click", () => {
        const page = item.getAttribute("data-page");
        window.location.href = routes[page];
    });
});

// DATA (AI STYLE)
const years = ["2020","2021","2022","2023","2024","2025","2026"];
const lotsData = [410, 450, 490, 520, 500, 540, 150];
const revenueData = [62, 68, 74, 79, 77, 82, 25];

// TOTALS
const totalLots = lotsData.reduce((a,b)=>a+b,0);
const totalRevenue = revenueData.reduce((a,b)=>a+b,0);

document.getElementById("totalLots").innerText = totalLots.toLocaleString();
document.getElementById("totalRevenue").innerText = "₱" + totalRevenue.toFixed(1) + "M";

// LOTS BAR CHART
new Chart(document.getElementById("lotsChart"), {
    type: 'bar',
    data: {
        labels: years,
        datasets: [{
            label: "Lots Sold",
            data: lotsData,
            backgroundColor: "#006647",
            borderRadius: 8
        }]
    },
    options: {
        plugins: {
            tooltip: {
                callbacks: {
                    label: (ctx) => ` ${ctx.label}: ${ctx.raw} lots`
                }
            }
        }
    }
});

// REVENUE LINE CHART
new Chart(document.getElementById("revenueChart"), {
    type: 'line',
    data: {
        labels: years,
        datasets: [{
            label: "Revenue",
            data: revenueData,
            fill: true,
            backgroundColor: "rgba(201,169,110,0.3)",
            borderColor: "#c9a96e",
            tension: 0.4
        }]
    },
    options: {
        plugins: {
            tooltip: {
                callbacks: {
                    label: (ctx) => ` ${ctx.label}: ₱${ctx.raw}M`
                }
            }
        }
    }
});