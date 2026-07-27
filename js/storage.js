// ==============================
// SEARCH HISTORY
// ==============================

function addHistory(city){

    history = [

        city,

        ...history.filter(
            c => c.toLowerCase() !== city.toLowerCase()
        )

    ].slice(0,5);

    localStorage.setItem(
        "wxHistory",
        JSON.stringify(history)
    );

    renderHistory();

}

function renderHistory(){

    const wrap =
        document.getElementById("historyChips");

    wrap.innerHTML = history
        .map(city =>

            `<span class="chip"
                onclick="fetchWeather('${city}')">

                ${city}

            </span>`

        ).join("");

}