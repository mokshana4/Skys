// ==============================
// TEMPERATURE CHART
// ==============================

function renderTemperatureChart(data) {

    const unitSymbol =
        unit === "metric" ? "°C" : "°F";

    const slots = data.list.slice(0, 8);

    const labels = slots.map(item => {

        const hour =
            new Date(item.dt * 1000).getHours();

        return `${hour}:00`;

    });

    const temperatures =
        slots.map(item =>
            Math.round(item.main.temp)
        );

    if (chartInst) {
        chartInst.destroy();
    }

    const ctx =
        document
            .getElementById("tempChart")
            .getContext("2d");

    chartInst = new Chart(ctx, {

        type: "line",

        data: {

            labels,

            datasets: [{

                data: temperatures,

                borderColor: "#f0c040",

                backgroundColor:
                    "rgba(240,192,64,.08)",

                borderWidth: 2.5,

                pointBackgroundColor:
                    "#f0c040",

                pointRadius: 5,

                fill: true,

                tension: .4

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    display: false
                }

            },

            scales: {

                x: {

                    ticks: {

                        color:
                            "rgba(232,237,245,.5)"

                    },

                    grid: {

                        color:
                            "rgba(255,255,255,.04)"

                    }

                },

                y: {

                    ticks: {

                        color:
                            "rgba(232,237,245,.5)",

                        callback(value) {

                            return value + unitSymbol;

                        }

                    },

                    grid: {

                        color:
                            "rgba(255,255,255,.04)"

                    }

                }

            }

        }

    });

}