import { useState } from "react";
import SearchBox from "./components/SearchBox";

function WeatherApp() {
    const [searchedCity, setSearchedCity] = useState("");

    function handleCitySearch(city) {
        setSearchedCity(city);
    }

    return (
        <div>
            <h1>Weather Application</h1>
            <p>Welcome to my Sapphire IQ Weather App!</p>

            <br />

            <SearchBox onSearch={handleCitySearch} />

            {searchedCity && (
                <p>You searched for: {searchedCity}</p>
            )}
        </div>
    );
}

export default WeatherApp;