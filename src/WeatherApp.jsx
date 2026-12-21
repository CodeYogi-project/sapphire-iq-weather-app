import { useState } from "react";
import SearchBox from "./components/SearchBox";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function WeatherApp() {
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleCitySearch(city) {
        setLoading(true);
        setError("");
        setWeather(null);

        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to fetch weather");
            }

            setWeather(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1>Weather Application</h1>
            <p>Welcome to my Sapphire IQ Weather App!</p>

            <br />

            <SearchBox onSearch={handleCitySearch} />

            {loading && <p>Loading weather...</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {weather && (
                <div>
                    <h2>{weather.name}</h2>
                    <p>Temperature: {weather.main.temp} °C</p>
                    <p>Humidity: {weather.main.humidity}%</p>
                    <p>Condition: {weather.weather[0].description}</p>
                    <p>Wind Speed: {(weather.wind.speed * 3.6).toFixed(1)} km/h</p>
                </div>
            )}
        </div>
    );
}

export default WeatherApp;