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

updateCpuData();

setInterval(updateCpuData, 5000);