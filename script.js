async function getWeather() {
const city = document.getElementById("city").value.trim();

if (!city) {
    alert("Please enter a city name!");
    return;
}

try {
    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const geoResponse = await fetch(geoURL);
    const geoData = await geoResponse.json();

    if (!geoData.results) {
        alert("City not found!");
        return;
    }

    const place = geoData.results[0];

    const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

    const response = await fetch(weatherURL);
    const data = await response.json();

    const weather = data.current;

    document.getElementById("cityName").innerText = place.name;
    document.getElementById("temperature").innerText =
        weather.temperature_2m + "°C";

    document.getElementById("description").innerText =
        "Weather Code: " + weather.weather_code;

    document.getElementById("humidity").innerText =
        "Humidity: " + weather.relative_humidity_2m + "%";

    document.getElementById("wind").innerText =
        "Wind Speed: " + weather.wind_speed_10m + " km/h";

} catch (error) {
    alert("Unable to fetch weather data!");
}

}
