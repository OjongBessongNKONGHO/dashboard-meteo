const countrySelect = document.querySelector("#country");
const cityInput = document.querySelector("#city");
const searchButton = document.querySelector(".search-button");
const cityList = document.querySelector(".city-list");
const currentWeatherCard = document.querySelector(".current-weather");
const forecastGrid = document.querySelector(".forecast-grid");

const countriesApiUrl = "https://restcountries.com/v3.1/all";
const geocodingApiUrl = "https://geocoding-api.open-meteo.com/v1/search";
const weatherApiUrl = "https://api.open-meteo.com/v1/forecast";

async function loadCountries() {
    try {
        const response = await fetch("https://restcountries.com/v3.1/all?fields=name,cca2");
        if (!response.ok) {
            throw new Error("Unable to load countries");
        }

        const countries = await response.json();

        // Sort alphabetically by country name
        countries.sort((a, b) => a.name.common.localeCompare(b.name.common));

        // Clear the existing hardcoded options
        countrySelect.innerHTML = "";

        // Add default option
        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Select a country";
        countrySelect.appendChild(defaultOption);

        // Add one option per country
        countries.forEach(country => {
            const option = document.createElement("option");
            option.value = country.cca2;
            option.textContent = country.name.common;
            countrySelect.appendChild(option);
        });

    } catch (error) {
        const errorOption = document.createElement("option");
        errorOption.textContent = "Error loading countries";
        countrySelect.appendChild(errorOption);
    }
}

async function searchCities() {
    try {
        // Step 1 - read and trim the city name
        const cityName = cityInput.value.trim();
        const countryCode = countrySelect.value;

        // Step 2 - validate both fields are filled
        if (!cityName || !countryCode) {
            cityList.innerHTML = "<p>Please enter a city name and select a country.</p>";
            return;
        }

        // Step 3 - show loading message
        cityList.innerHTML = "<p>Searching...</p>";

        // Step 4 - build the API URL
        const params = new URLSearchParams({
            name: cityName,
            country_code: countryCode,
            count: 10,
            language: "fr",
            format: "json"
        });

        const response = await fetch(`${geocodingApiUrl}?${params}`);
        if (!response.ok) {
            throw new Error("Unable to search cities");
        }

        const data = await response.json();

        // Step 5 - check if results exist
        if (!data.results || data.results.length === 0) {
            cityList.innerHTML = "<p>No cities found.</p>";
            return;
        }

        // Step 6 - display the results
        displayCities(data.results);

    } catch (error) {
        cityList.innerHTML = `<p>Error: ${error.message}</p>`;
    }
}

function displayCities(cities) {
    // Step 1 - clear the list
    cityList.innerHTML = "";

    // Step 2 - loop through cities and create a button for each
    cities.forEach((city, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "city-item";

        // First city gets the active class
        if (index === 0) {
            button.classList.add("active");
        }

        // Fill the button with city info
        button.innerHTML = `
            <span>
                <strong>${city.name}</strong>
                <small>${city.admin1 ?? ""}, ${city.country}</small>
            </span>
            <span class="coords">${city.latitude.toFixed(2)}, ${city.longitude.toFixed(2)}</span>
        `;

        // Step 3 - click event
        button.addEventListener("click", function () {
            // Remove active from all buttons
            document.querySelectorAll(".city-item").forEach(btn => {
                btn.classList.remove("active");
            });

            // Add active to clicked button
            button.classList.add("active");

            // Load weather for this city
            loadWeather(city);
        });

        cityList.appendChild(button);
    });

    // Step 4 - automatically load weather for the first city
    loadWeather(cities[0]);
}

async function loadWeather(city) {
    try {
        // Step 1 - show loading message
        currentWeatherCard.innerHTML = "<p>Loading weather...</p>";
        forecastGrid.innerHTML = "";

        // Step 2 - build the API URL
        const params = new URLSearchParams({
            latitude: city.latitude,
            longitude: city.longitude,
            current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
            daily: "temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code",
            forecast_days: 5,
            timezone: "auto"
        });

        const response = await fetch(`${weatherApiUrl}?${params}`);
        if (!response.ok) {
            throw new Error("Unable to load weather");
        }

        const data = await response.json();

        // Step 3 - display current weather and forecast
        displayCurrentWeather(city, data.current);
        displayForecast(data.daily);

    } catch (error) {
        currentWeatherCard.innerHTML = `<p>Error: ${error.message}</p>`;
        forecastGrid.innerHTML = "";
    }
}

function displayCurrentWeather(city, current) {
    currentWeatherCard.innerHTML = `
        <div>
            <p class="eyebrow">Current Weather</p>
            <h2>${city.name}</h2>
            <p class="location">${city.admin1 ?? ""}, ${city.country}</p>
        </div>

        <div class="temperature">
            <span>${Math.round(current.temperature_2m)}°</span>
            <small>${getWeatherLabel(current.weather_code)}</small>
        </div>

        <div class="weather-stats">
            <div>
                <span>Wind</span>
                <strong>${Math.round(current.wind_speed_10m)} km/h</strong>
            </div>
            <div>
                <span>Humidity</span>
                <strong>${current.relative_humidity_2m}%</strong>
            </div>
            <div>
                <span>Weather code</span>
                <strong>${current.weather_code}</strong>
            </div>
        </div>
    `;
}

function displayForecast(daily) {
    // Step 1 - clear the grid
    forecastGrid.innerHTML = "";

    // Step 2 - loop through each day
    daily.time.forEach((date, index) => {
        const card = document.createElement("article");
        card.className = "forecast-card card";

        card.innerHTML = `
            <p>${formatDate(date)}</p>
            <strong>${Math.round(daily.temperature_2m_max[index])}° / ${Math.round(daily.temperature_2m_min[index])}°</strong>
            <span>Rain: ${daily.precipitation_sum[index]} mm</span>
            <span>${getWeatherLabel(daily.weather_code[index])}</span>
        `;

        forecastGrid.appendChild(card);
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "short"
    });
}

function getWeatherLabel(code) {
    const labels = {
        0:  "Clear sky",
        1:  "Mainly clear",
        2:  "Partly cloudy",
        3:  "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Slight snow",
        73: "Moderate snow",
        75: "Heavy snow",
        80: "Slight rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        95: "Thunderstorm"
    };

    return labels[code] ?? "Unknown weather";
}

searchButton.addEventListener("click", searchCities);

cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchCities();
    }
});

loadCountries();