import React, { useState } from "react";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "3ea427c5840a6da66c31f4d8fb089e15";

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name!");
      return;
    }

    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found!");
        setWeatherData(null);
      } else {
        setWeatherData(data);
        setError("");
      }

    } catch (err) {
      setError("Something went wrong!");
    }
  };

  return (
    <div className="weather-container">

      <h2>Weather App</h2>

      <div className="input-box">
        <input type="text" placeholder="Enter city name..." value={city} onChange={(e) => setCity(e.target.value)} />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}


      {weatherData && (
        <div className="weather-card">
          <h3>{weatherData.name}</h3>
          <p>Temperature: {weatherData.main.temp}°C</p>
          <p>Humidity: {weatherData.main.humidity}%</p>
          <p>Wind: {weatherData.wind.speed} km/h</p>
          <p>Weather: {weatherData.weather[0].description}</p>
        </div>
      )}

    </div>
  );
};

export default Weather;
