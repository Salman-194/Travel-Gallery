
const dogImage = document.getElementById("dogImage");
const newDogBtn = document.getElementById("newDogBtn");
const dogStatus = document.getElementById("dogStatus");
const weather = document.getElementById("weather");

// Fetch random dog image
async function loadDog() {
    dogStatus.textContent = "Loading a cute dog...";

    newDogBtn.disabled = true;

    try {
        const response = await fetch(
            "https://dog.ceo/api/breeds/image/random"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch dog image");
        }

        const data = await response.json();

        dogImage.src = data.message;
        dogStatus.textContent = "Enjoy your happy dog! 🐶";

    } catch (error) {
        dogStatus.textContent = "Failed to load dog image. Try again!";
        console.error(error);

    } finally {
        newDogBtn.disabled = false;
    }
}

// Fetch Chennai weather
async function loadWeather() {
    weather.textContent = "Loading weather...";

    try {
        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=Asia%2FKolkata"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch weather");
        }

        const data = await response.json();

        const temperature = data.current.temperature_2m;
        const humidity = data.current.relative_humidity_2m;
        const wind = data.current.wind_speed_10m;

        weather.innerHTML = `
            🌡️ Temperature: ${temperature}°C<br><br>
            💧 Humidity: ${humidity}%<br><br>
            💨 Wind Speed: ${wind} km/h
        `;

    } catch (error) {
        weather.textContent = "Unable to load weather. Try again!";
        console.error(error);
    }
}

// New Dog button
newDogBtn.addEventListener("click", loadDog);

// Load data when page opens
loadDog();
loadWeather();
