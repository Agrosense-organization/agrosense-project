package com.agrosense.backend.controller;

import com.agrosense.backend.model.WeatherData;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
public class WeatherController {

    private final Random random = new Random();
    private final String[] CONDITIONS = {"Sunny", "Partly Cloudy", "Cloudy", "Light Rain"};
    private final String[] WIND_DIRS = {"NE", "NW", "SE", "SW", "N", "S"};

    @GetMapping("/weather")
    public WeatherData getCurrentWeather() {
        String condition = CONDITIONS[random.nextInt(CONDITIONS.length)];
        String windDir = WIND_DIRS[random.nextInt(WIND_DIRS.length)];
        int windSpeed = 10 + random.nextInt(10);

        return new WeatherData(
                25 + random.nextInt(8),
                condition,
                60 + random.nextInt(21),
                windSpeed + " km/h (" + windDir + ")",
                random.nextInt(40),
                35 + random.nextInt(21),
                3 + random.nextInt(6),
                4.2
        );
    }

    @GetMapping("/weather/forecast")
    public List<Map<String, Object>> getForecast() {
        String[] days = {"Tomorrow", "Thursday", "Friday", "Saturday", "Sunday"};
        String[] icons = {"☀️", "🌦️", "⛈️", "⛅", "☀️"};
        String[] conds = {"Sunny", "Scattered Showers", "Thunderstorms", "Partly Cloudy", "Sunny"};

        List<Map<String, Object>> forecast = new ArrayList<>();
        for (int i = 0; i < days.length; i++) {
            Map<String, Object> day = new LinkedHashMap<>();
            int hi = 27 + random.nextInt(5);
            int lo = 22 + random.nextInt(4);
            day.put("day", days[i]);
            day.put("temp", hi + "°C / " + lo + "°C");
            day.put("condition", conds[i]);
            day.put("icon", icons[i]);
            forecast.add(day);
        }
        return forecast;
    }
}
