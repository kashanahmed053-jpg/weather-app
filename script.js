const apiKey = "83e4021b19e6c00db08f90024bfeb612"; 

async function getWeather() {
  const city = document.getElementById("city").value;

  if(city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("API Error: " + response.status);
    }

    const data = await response.json();

    document.getElementById("temp").innerText = data.main.temp + "°C";
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").innerText = "Wind: " + data.wind.speed + " km/h";

    const iconCode = data.weather[0].icon;
document.getElementById("icon").src =
  `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  } catch (error) {
    console.log(error);
    alert("Error: " + error.message);
  }
}