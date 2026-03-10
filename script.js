const inputCity = document.getElementById("city");
const getWeatherBtn = document.getElementById("getWeather");
const weatherResult = document.getElementById("weatherResult");

let API_KEY = "a46402c58fd169f03bfe1e59ae8540ce";

const getWeather = () => {
    const city = inputCity.value.trim();

    if (city === "") return;

    weatherResult.innerHTML = "";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
    .then((res) => {
        if (!res.ok) throw new Error('City not found');
        return res.json();
    })
    .then((data) => {
        console.log(data);
        const cityName = document.createElement("h1");
        cityName.textContent = data.name;

        const weatherIcon = document.createElement("img");
        weatherIcon.src = `https://openweathermap.org/img/w/${data.weather[0].icon}.png`;

        const weatherDescription = document.createElement("p");
        weatherDescription.textContent = data.weather[0].description;

        const temperature = document.createElement("p");
        temperature.textContent = `Temperature: ${data.main.temp}°C`;

        weatherResult.appendChild(cityName);
        weatherResult.appendChild(weatherIcon);
        weatherResult.appendChild(weatherDescription);
        weatherResult.appendChild(temperature);

        inputCity.value = "";
    })
    .catch((error) => {
        weatherResult.innerHTML = `<p>Error: ${error.message}</p>`;
    });
};

getWeatherBtn.addEventListener("click", getWeather);

inputCity.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getWeather();
    }
});