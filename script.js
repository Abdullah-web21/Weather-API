const inputBox = document.querySelector(".inputBox");
const searchBtn = document.getElementById("searchBtn");
const weather_img = document.querySelector(".weatherImage");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.getElementById("humidityValue");
const wind_speed = document.getElementById("windValue");
const locationnotfound = document.querySelector(".locationnotfound");
const weather_body = document.querySelector(".WeatherBody");
const FeelLike = document.querySelector(".feelLike");

async function checkWeather(city) {
  const key = "1c2bae37f223b8ed7cc76b7f092f9dea";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}`;
  const weather_data = await fetch(url);
  const data = await weather_data.json();

  if(inputBox.value == ""){
    alert("Enter a City Name");
  }

  if (data.cod === "404") {
    locationnotfound.style.display = "flex";
    weather_body.style.display = "none";
    return;
  }
  locationnotfound.style.display = "none";
  weather_body.style.display = "flex";

  temperature.innerText = Math.round(data.main.temp - 273.15);
  description.innerText = data.weather[0].description;
  humidity.innerText = data.main.humidity + "%";
  wind_speed.innerText = data.wind.speed + "Km/H";
  FeelLike.innerText = Math.round(data.main.feels_like - 273.15);

  switch (data.weather[0].main) {
    case "Clouds":
      weather_img.src = "assets/cloud.png";
      break;
    case "Clear":
      weather_img.src = "assets/clear.png";
      break;
    case "Rain":
      weather_img.src = "assets/rain.png";
      break;
    case "Haze":
      weather_img.src = "assets/haze.webp";
      break;
    case "Snow":
      weather_img.src = "assets/snow.png";
      break;
    case "Mist":
      weather_img.src = "assets/mist.png";
      break;
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(inputBox.value);
});
