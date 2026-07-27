// ==============================
// WEATHER ICON
// ==============================

function getIcon(code){

    if(code>=200 && code<300) return "⛈️";
    if(code>=300 && code<400) return "🌦️";
    if(code>=500 && code<600) return "🌧️";
    if(code>=600 && code<700) return "❄️";
    if(code>=700 && code<800) return "🌫️";

    if(code===800) return "☀️";
    if(code===801) return "🌤️";
    if(code===802) return "⛅";

    return "☁️";

}

function getSkyClass(code){

    if(code===800 || code===801)
        return "sunny";

    if(code>=800)
        return "cloudy";

    if(code>=500 && code<600)
        return "rainy";

    return "cloudy";

}

// ==============================
// STARS
// ==============================

function makeStars(){

    const wrap =
        document.getElementById("stars");

    for(let i=0;i<80;i++){

        const star =
            document.createElement("div");

        star.className="star";

        const size =
            Math.random()*2+1;

        star.style.cssText=`
            width:${size}px;
            height:${size}px;
            left:${Math.random()*100}%;
            top:${Math.random()*100}%;

            --d:${(Math.random()*4+2).toFixed(1)}s;
            --delay:${(Math.random()*5).toFixed(1)}s;
            --op:${(Math.random()*0.6+0.2).toFixed(2)};
        `;

        wrap.appendChild(star);

    }

}

// ==============================
// HELPERS
// ==============================

function showError(message){

    const error =
        document.getElementById("errorMsg");

    error.style.display =
        message ? "block" : "none";

    error.textContent =
        message;

}

function showLoading(show){

    document
        .getElementById("loading")
        .classList
        .toggle("active",show);

}

function hideWeather(){

    document
        .getElementById("weatherSection")
        .classList
        .remove("visible");

}

// ==============================
// CURRENT WEATHER
// ==============================

function renderCurrent(data){

    const unitSymbol =
        unit==="metric"
            ?"°C"
            :"°F";

    const windUnit =
        unit==="metric"
            ?"m/s"
            :"mph";

    cityName.textContent =
        data.name;

    cityCountry.textContent =
        data.sys.country;

    conditionText.textContent =
        data.weather[0].description;

    mainIcon.textContent =
        getIcon(data.weather[0].id);

    tempBig.textContent =
        `${Math.round(data.main.temp)}${unitSymbol}`;

    feelsLike.textContent =
        `Feels like ${Math.round(data.main.feels_like)}${unitSymbol}`;

    statHumidity.textContent =
        data.main.humidity+"%";

    statWind.textContent =
        data.wind.speed+" "+windUnit;

    statVis.textContent =
        (data.visibility/1000).toFixed(1)+" km";

    statPressure.textContent =
        data.main.pressure+" hPa";

    skyBg.className =
        "sky-bg "+getSkyClass(data.weather[0].id);

    weatherSection.classList.add("visible");

}

// ==============================
// FORECAST
// ==============================

function renderForecast(data){

    const unitSymbol =
        unit==="metric"
            ?"°C"
            :"°F";

    const days={};

    data.list.forEach(item=>{

        const date =
            new Date(item.dt*1000);

        const key =
            date.toDateString();

        if(!days[key]){

            days[key]={

                highs:[],

                lows:[],

                icons:[],

                date

            };

        }

        days[key].highs.push(item.main.temp_max);
        days[key].lows.push(item.main.temp_min);
        days[key].icons.push(item.weather[0].id);

    });

    forecastGrid.innerHTML =

        Object.keys(days)

        .slice(0,5)

        .map(key=>{

            const d=days[key];

            return `

            <div class="forecast-card">

                <div class="forecast-day">

                    ${d.date.toLocaleDateString("en",{weekday:"short"})}

                </div>

                <div class="forecast-icon">

                    ${getIcon(d.icons[2]||d.icons[0])}

                </div>

                <div class="forecast-high">

                    ${Math.round(Math.max(...d.highs))}${unitSymbol}

                </div>

                <div class="forecast-low">

                    ${Math.round(Math.min(...d.lows))}${unitSymbol}

                </div>

            </div>

            `;

        })

        .join("");

    renderTemperatureChart(data);

}