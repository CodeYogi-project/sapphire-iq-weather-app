import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

function InfoBox({ weather }) {
    return (
        <Card
        sx={{
            maxWidth: 350,
            margin: "24px auto 0",
            boxShadow: 3,
        }}
        >
            <CardContent>
                <Typography variant="h5" gutterBottom>
                    {weather.name}
                </Typography>

                <Typography>
                    Temperature: {Number(weather.main.temp.toFixed(1))} °C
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