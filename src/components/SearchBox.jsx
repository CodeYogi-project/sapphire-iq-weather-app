import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

function SearchBox({onSearch}) {
    const [city, setCity] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const cityName = city.trim();

        if (!cityName) {
            return;
        }

        onSearch(cityName);
    }

    return (
        <form onSubmit={handleSubmit}>
            <TextField
            label="Enter City Name"
            variant="outlined"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            required
            />

            <br />
            <br />

            <Button type="submit" variant="contained">
                Search
            </Button>
        </form>
    );
}

export default SearchBox;