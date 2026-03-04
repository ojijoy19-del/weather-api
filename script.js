const inputCity = document.getElementById("city");
const getWeatherBtn = document.getElementById("getWeather");
const weatherResult =document.getElementById
("weatherResult");
//let API_KEY

const getWeather = function (){
    const city = inputCity.ariaValueMax;

    if (city === "") 
    return;
}
fetch()
.then((res) => res.json())
.then((data) => {
    console.log(data);
    const cityName = document.createElement("h1");
    cityName.textContent = data.name;

    const weatherIcon = document.createElement("ing");
    weatherIcon.src = data.weather[0].icon;

    const weatherDescription = document.createElement("p");
    weatherDescription.textContent = data.weather[0].description;

    const temperature = document.createElement("p");
    temperature.textContent = `Temperature: ${data.main.temp}K`;

    weatherResult.appendChild(cityName);
    weatherResult.appendChild(weatherIcon);
    weatherResult.appendChild(weatherDescription);
    weatherResult.appendChild(temperature);

    city.value ="";
});

getWeatherBtn.addEventListener("click", getWeather);