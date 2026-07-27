// ==============================
// API CALLS
// ==============================

async function getCurrentWeather(city){

    const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=${unit}&appid=${API_KEY}`
    );

    if(!response.ok){

        throw new Error(
            response.status === 404
                ? `City "${city}" not found.`
                : "API Error. Check API Key."
        );

    }

    return await response.json();

}

async function getForecast(city){

    const response = await fetch(
        `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=${unit}&appid=${API_KEY}`
    );

    if(!response.ok){

        throw new Error("Unable to fetch forecast.");

    }

    return await response.json();

}