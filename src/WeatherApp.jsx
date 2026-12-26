import { useState } from "react";
import SearchBox from "./components/SearchBox";
import InfoBox from "./components/InfoBox";
import Alert from "@mui/material/Alert";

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
            console.error("Weather API Request Failed:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="weather-container">
            <div className="glass-search-panel">
                <h1>Weather Application</h1>
                <p>Welcome to my Sapphire IQ Weather App!</p>
                
                <SearchBox onSearch={handleCitySearch} />
            </div>

            {loading && <p>Loading weather...</p>}

            {error && (
                <Alert
                severity="error"
                sx={{
                    maxWidth: 500,
                    margin: "20px auto",
                    borderRadius: "12px",
                }}
                >
                    {error}
                </Alert>
            )}

            {weather && <InfoBox weather={weather} />}
        </div>
    );
}

export default WeatherApp;