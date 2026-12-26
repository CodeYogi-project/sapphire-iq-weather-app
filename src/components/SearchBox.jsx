import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

function SearchBox({onSearch}) {
    const [city, setCity] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const cityName = city.trim();

        if (cityName.length < 2) {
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
            helperText={
                city.length > 0 && city.trim().length < 2
                ? "Please Enter At Least 2 Characters"
                : ""
            }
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