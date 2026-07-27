// ==============================
// WEATHER FETCH
// ==============================

async function fetchWeather(city){

    showError("");

    showLoading(true);

    hideWeather();

    try{

        const current =
            await getCurrentWeather(city);

        const forecast =
            await getForecast(city);

        renderCurrent(current);

        renderForecast(forecast);

        addHistory(current.name);

    }

    catch(error){

        showError(error.message);

    }

    finally{

        showLoading(false);

    }

}

// ==============================
// UNIT TOGGLE
// ==============================

function setUnit(selectedUnit){

    unit = selectedUnit;

    btnC.classList.toggle(
        "active",
        unit==="metric"
    );

    btnF.classList.toggle(
        "active",
        unit==="imperial"
    );

    const city =
        cityName.textContent;

    if(city && city!=="—"){

        fetchWeather(city);

    }

}

// ==============================
// EVENTS
// ==============================

searchBtn.addEventListener(

    "click",

    ()=>{

        const city =
            searchInput.value.trim();

        if(city){

            fetchWeather(city);

        }

    }

);

searchInput.addEventListener(

    "keydown",

    event=>{

        if(event.key==="Enter"){

            const city =
                searchInput.value.trim();

            if(city){

                fetchWeather(city);

            }

        }

    }

);

// ==============================
// UNIT BUTTON EVENTS
// ==============================

btnC.addEventListener("click", () => {

    setUnit("metric");

});

btnF.addEventListener("click", () => {

    setUnit("imperial");

});

// ==============================
// INITIALIZE
// ==============================

makeStars();

renderHistory();