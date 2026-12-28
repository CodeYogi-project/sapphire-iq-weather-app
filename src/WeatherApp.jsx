import { useState, useEffect } from "react";
import SearchBox from "./components/SearchBox";
import InfoBox from "./components/InfoBox";
import Alert from "@mui/material/Alert";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

async function fetchWeather(city) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to Fetch Weather");
    }

    return data;
}

function WeatherApp() {
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(null);
    const [isFahrenheit, setIsFahranheit] = useState(false);
    const isWinter = weather !== null && weather.main.temp <= 0;

    useEffect(() => {
        document.body.classList.toggle("winter-mode", isWinter);

        return () => {
            document.body.classList.remove("winter-mode");
        };
    }, [isWinter]);

    async function handleCitySearch(city) {
        setLoading(true);
        setError("");
        setWeather(null);

        try {
            const data = await fetchWeather(city);

            setWeather(data);
            setLastUpdated(new Date());
        } catch (err) {
            console.error("Weather API Request Failed:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        let cancelled = false;

        async function loadDefaultCity() {
            try {
                const data = await fetchWeather("Delhi");

                if (!cancelled) {
                    setWeather(data);
                    setLastUpdated(new Date());
                }
            } catch (err) {
                if (!cancelled) {
                    console.error("Weather API Request Failed:", err);
                    setError(err.message);
                }
            }
        }

        loadDefaultCity();

        return () => {
            cancelled = true;
        }
    }, []);

    return (
        <div className="weather-container">
            <div className="glass-search-panel">
                <h1>Weather Application</h1>
                <p>Welcome to my Sapphire IQ Weather App!</p>

                <SearchBox onSearch={handleCitySearch} />
                <FormControlLabel
                sx={{ marginTop: 2 }}
                    control={
                        <Switch
                            checked={isFahrenheit}
                            onChange={(event) => setIsFahranheit(event.target.checked)}
                        />
                    }
                    label={isFahrenheit ? "Fahrenheit (°F)" : "Celsius (°C)"}
                />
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

            {weather && (
                <InfoBox
                    weather={weather}
                    isFahrenheit={isFahrenheit}
                />
            )}
            {lastUpdated && weather && (
                <p className="last-updated">
                    Last Updated: {lastUpdated.toLocaleString()}
                </p>
            )}
        </div>
    );
}

export default WeatherApp;