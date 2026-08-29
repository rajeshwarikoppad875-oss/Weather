const API_KEY = "75396eeebc62182c755ab1f2789fad6f";       
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");


// Get weather by city
async function getWeatherByCity(city) {

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    getWeather(url);
}


// Get weather by latitude and longitude
async function getWeatherByLocation(latitude, longitude) {

    const url =
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;

    getWeather(url);
}


// Main API function
async function getWeather(url) {

    try {

        loading.style.display = "block";
        error.textContent = "";
        weatherCard.style.display = "none";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (err) {

        error.textContent = err.message;

    } finally {

        loading.style.display = "none";
    }
}


// Display weather
function displayWeather(data) {

    cityName.textContent =
        `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        Math.round(data.main.temp);

    description.textContent =
        data.weather[0].description;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    humidity.textContent =
        `${data.main.humidity}%`;

    wind.textContent =
        `${data.wind.speed} m/s`;

    pressure.textContent =
        `${data.main.pressure} hPa`;

    weatherCard.style.display = "block";
}


// Search button
searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        error.textContent = "Please enter a city name.";
        return;
    }

    getWeatherByCity(city);
});


// Enter key
cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});


// Use current location
locationBtn.addEventListener("click", () => {

    if (!navigator.geolocation) {

        error.textContent =
            "Geolocation is not supported by your browser.";

        return;
    }

    loading.style.display = "block";
    error.textContent = "";

    navigator.geolocation.getCurrentPosition(

        (position) => {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;

            getWeatherByLocation(latitude, longitude);
        },

        () => {

            loading.style.display = "none";

            error.textContent =
                "Unable to access your location.";
        }
    );
});


// Load default weather
getWeatherByCity("Karnataka");