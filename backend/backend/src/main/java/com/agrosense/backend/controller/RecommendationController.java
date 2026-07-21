package com.agrosense.backend.controller;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
public class RecommendationController {

    @GetMapping("/recommendations")
    public Map<String, Object> getRecommendations() {
        List<Map<String, Object>> crops = Arrays.asList(
            createCropRec("🌾 Wheat", "Highly Suitable (94%)",
                "Temperature (29°C) and neutral soil pH (6.5) are ideal for early-stage Wheat growth.",
                "Prepare soil for the next sowing cycle."),
            createCropRec("🍅 Tomatoes", "Suitable (88%)",
                "High soil moisture (58%) in the South Greenhouse meets Tomato water retention requirements.",
                "Monitor for early signs of leaf blight due to high humidity."),
            createCropRec("🌽 Maize", "Moderate (72%)",
                "Maize can grow, but soil nitrogen in East Orchard must be amended before planting.",
                "Apply nitrogen-based compost for 15% growth efficiency increase.")
        );

        List<Map<String, Object>> maintenance = Arrays.asList(
            createMaintenanceRec("💦 Irrigation", "Activate Orchard Drip Grid", "High",
                "Soil moisture in Node SN-03 is critically low (28%). Initiate a 45-minute drip irrigation cycle.",
                "Immediate Action Required"),
            createMaintenanceRec("🧪 Fertilization", "Nitrogen Boost (SN-03)", "Medium",
                "Apply Nitrogen fertilizer (45 mg/kg target) to North Field and East Orchard.",
                "Schedule within 48 hours"),
            createMaintenanceRec("🛡️ Crop Protection", "Pesticide Spraying Window", "Low",
                "Wind speed 14 km/h. Favorable window before Friday rain. Avoid spraying above 15 km/h.",
                "Schedule by Thursday morning")
        );

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("crops", crops);
        response.put("maintenance", maintenance);
        return response;
    }

    private Map<String, Object> createCropRec(String crop, String suitability, String reason, String action) {
        Map<String, Object> rec = new LinkedHashMap<>();
        rec.put("crop", crop);
        rec.put("suitability", suitability);
        rec.put("reason", reason);
        rec.put("action", action);
        return rec;
    }

    private Map<String, Object> createMaintenanceRec(String category, String title,
                                                       String priority, String details, String timestamp) {
        Map<String, Object> rec = new LinkedHashMap<>();
        rec.put("category", category);
        rec.put("title", title);
        rec.put("priority", priority);
        rec.put("details", details);
        rec.put("timestamp", timestamp);
        return rec;
    }
}
