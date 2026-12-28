import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";

import WbSunnyIcon from "@mui/icons-material/WbSunny";
import CloudIcon from "@mui/icons-material/Cloud";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import GrainIcon from "@mui/icons-material/Grain";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import SevereColdIcon from "@mui/icons-material/SevereCold";

function getWeatherIcon(condition) {
    switch (condition) {
        case "Clear":
            return <WbSunnyIcon sx={{ fontSize: 50, color: "#FFB300" }} />;

        case "Clouds":
            return <CloudIcon sx={{ fontSize: 50, color: "#78909C" }} />;

        case "Rain":
        case "Drizzle":
            return <WaterDropIcon sx={{ fontSize: 50, color: "#4FC3F7" }} />;

        case "Thunderstorm":
            return <ThunderstormIcon sx={{ fontSize: 50, color: "#7E57C2" }} />;

        case "Mist":
        case "Fog":
        case "Haze":
        case "Smoke":
        case "Dust":
            return <GrainIcon sx={{ fontSize: 50, color: "#90A4AE" }} />;

        case "Snow":
            return <AcUnitIcon sx={{ fontSize: 50, color: "#29B6F6" }} />;

        default:
            return <CloudIcon sx={{ fontSize: 50, color: "#78909C" }} />;
    }
}

function convertTemperature(celsius, isFahrenheit) {
    const temperature = isFahrenheit
    ? (celsius * 9 / 5) + 32
    : celsius;

    return Number(temperature.toFixed(1));
}

function InfoBox({ weather, isFahrenheit }) {

    const temperature = weather.main.temp;
    const temperatureColor =
        temperature > 30
            ? "#D32F2F"
            : temperature < 10
                ? "#1976D2"
                : "inherit";

    return (
        <Card
            sx={{
                maxWidth: 350,
                margin: "24px auto 0",
                
                backgroundColor: "rgba(255, 255, 255, 0.35)",

                backdropFilter: "blur(15px)",
                WebkitBackdropFilter: "blur(15px)",

                border: "1px solid rgba(255, 255, 255, 0.4)",
                borderRadius: "20px",

                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
            }}
        >
            <CardContent>
                <Typography variant="h5" gutterBottom>
                    {weather.name}
                </Typography>

                <Typography variant="subtitle1">
                    Country: {weather.sys.country}
                </Typography>

                <CardMedia
                component="div"
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: "16px",
                }}
                >
                {weather.main.temp <= 0
                    ? <SevereColdIcon sx={{ fontSize: 50, color: "#0288D1" }} />
                    : getWeatherIcon(weather.weather[0].main)
                }
                </CardMedia>

                <Typography>
                    Temperature:{" "}
                    <span style={{ color: temperatureColor }}>
                        {convertTemperature(temperature, isFahrenheit)} °{isFahrenheit ? "F" : "C"}
                    </span>
                </Typography>

                <Typography>
                    Min. Temperature: {convertTemperature(weather.main.temp_min, isFahrenheit)} °{isFahrenheit ? "F" : "C"}
                </Typography>

                <Typography>
                    Max. Temperature: {convertTemperature(weather.main.temp_max, isFahrenheit)} °{isFahrenheit ? "F" : "C"}
                </Typography>

                <Typography>
                    Humidity: {weather.main.humidity}%
                </Typography>

                <Typography>
                    Condition: {weather.weather[0].description}
                </Typography>

                <Typography>
                    Wind Speed: {Number((weather.wind.speed * 3.6).toFixed(1))} km/h
                </Typography>
            </CardContent>
        </Card>
    );
}

export default InfoBox;