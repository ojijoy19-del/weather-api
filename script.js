const inputCity = document.getElementById("city");
const getWeatherBtn = document.getElementById("getWeather");
const weatherResult =document.getElementById
("weatherResult");

let API_KEY = "a46402c58fd169f03bfe1e59ae8540ces";

const getWeather = function (){
    const city = inputCity.value;

    if (city === "") 
    return;

    weatherResult.innerHTML = "";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`)
    .then((res) => res.json())
    .then((data) => {
    console.log(data);
    const cityName = document.createElement("h1");
    cityName.textContent = data.name;

    const weatherIcon = document.createElement("img");
    weatherIcon.src = data.weather[0].icon;

    const weatherDescription = document.createElement("p");
    weatherDescription.textContent = data.weather[0].description;

    const temperature = document.createElement("p");
    temperature.textContent = `Temperature: ${data.main.temp}K`;

    weatherResult.appendChild(cityName);
    weatherResult.appendChild(weatherIcon);
    weatherResult.appendChild(weatherDescription);
    weatherResult.appendChild(temperature);

    inputCity.value ="";
});

getWeatherBtn.addEventListener("click", getWeather);
};