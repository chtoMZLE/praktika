const SERVICE_URL = "/api/cpu";

let totalRequests = 0;
let errorRequests = 0;

let lastGoodValue = 0;

let labels = [];
let values = [];

const MAX_POINTS = 20;

const ctx = document.getElementById("cpuChart").getContext("2d");
const cpuChart = new Chart(ctx, {
    type: "line",
    data: {
        labels: labels,
        datasets: [{
            label: "Загрузка CPU, %",
            data: values,
            borderColor: "blue",
            backgroundColor: "rgba(0, 0, 255, 0.1)",
            tension: 0.2,
            fill: true
        }]
    },
    options: {
        animation: false,
        scales: {
            y: {
                min: 0,
                max: 100,
                title: {
                    display: true,
                    text: "%"
                }
            }
        }
    }
});

async function updateCpuData() {
    let value;

    try {
        const response = await fetch(SERVICE_URL);
        const text = await response.text();
        value = Number(text.trim());
    } catch (err) {
        console.log("Ошибка запроса:", err);
        value = 0;
    }

    totalRequests++;

    if (value === 0) {
        errorRequests++;
        value = lastGoodValue;
    } else {
        lastGoodValue = value;
    }

    const timeLabel = new Date().toLocaleTimeString();
    labels.push(timeLabel);
    values.push(value);

    if (labels.length > MAX_POINTS) {
        labels.shift();
        values.shift();
    }

    cpuChart.update();

    updateStatsText();
}

function updateStatsText() {
    const errorPercent = totalRequests === 0
        ? 0
        : Math.round((errorRequests / totalRequests) * 100);

    document.getElementById("totalCount").textContent = totalRequests;
    document.getElementById("errorCount").textContent = errorRequests;
    document.getElementById("errorPercent").textContent = errorPercent;
}


updateCpuData();

setInterval(updateCpuData, 5000);