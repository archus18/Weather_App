let apiKey = '331ca92302e15a439c9d10c2f72bc394';

let city = document.getElementById('city');
let country = document.getElementById('country');
let resultDiv = document.getElementById('weather-card');

document.getElementById('weather-form').addEventListener('submit', function(event) {
    event.preventDefault();
    let cityName = city.value;
    let countryCode = country.value;
    getWeather(cityName, countryCode);
});

async function getWeather(cityName, countryCode) {

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName},${countryCode}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error('City not found');
        }

        let data = await response.json();
        displayWeather(data);

    } catch (error) {
        console.error("Error fetching weather:", error);
        resultDiv.innerHTML = `<p style="color:white;">City not found. Try again!</p>`;
    }
}

function displayWeather(data) {
    let condition = data.weather[0].main.toLowerCase();

    if (condition.includes("cloud")) {
        document.body.style.backgroundImage = "url('cloudy.jpg')";
    }
    else if (condition.includes("rain")) {
        document.body.style.backgroundImage = "url('rainy.jpg')";
    }
    else if (condition.includes("clear")) {
        document.body.style.backgroundImage = "url('sunny.jpg')";
    }
    else if (condition.includes("snow")) {
        document.body.style.backgroundImage = "url('snow.jpg')";
    }
    else if (condition.includes("mist") || condition.includes("fog") || condition.includes("haze")) {
        document.body.style.backgroundImage = "url('mist.jpg')";
    }
    else {
        document.body.style.backgroundImage = "url('default.jpg')";
    }

    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";

    resultDiv.innerHTML = `
        <h2>Weather in ${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Feels Like: ${data.main.feels_like} °C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Condition: ${data.weather[0].description}</p>
    `;
}
