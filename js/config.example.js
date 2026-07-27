// ==============================
// CONFIGURATION
// ==============================

const API_KEY = "YOUR_API_KEY";

const BASE_URL = "https://api.openweathermap.org/data/2.5";

let unit = "metric";

let history = JSON.parse(
    localStorage.getItem("wxHistory") || "[]"
);

let chartInst = null;