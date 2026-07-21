package com.agrosense.backend.controller;

import com.agrosense.backend.model.SensorNode;
import com.agrosense.backend.repository.AlertRepository;
import com.agrosense.backend.repository.SensorNodeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class DashboardController {

    @Autowired
    private SensorNodeRepository sensorNodeRepository;
    
    @Autowired
    private AlertRepository alertRepository;

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboardSummary() {
        List<SensorNode> sensors = sensorNodeRepository.findAll();
        
        double avgTemp = sensors.stream().mapToDouble(SensorNode::getSoilTemp).average().orElse(25.0);
        double avgMoisture = sensors.stream().mapToDouble(SensorNode::getSoilMoisture).average().orElse(45.0);
        double avgNitrogen = sensors.stream().mapToDouble(SensorNode::getNitrogen).average().orElse(40.0);
        double avgPh = sensors.stream().mapToDouble(SensorNode::getPh).average().orElse(6.5);
        
        long activeAlerts = alertRepository.findAll().stream().filter(a -> !a.isAcknowledged()).count();
        long onlineSensors = sensors.stream().filter(s -> "Active".equals(s.getStatus())).count();

        String cropHealth = avgMoisture < 35 ? "Needs Water" : (avgTemp > 35 ? "Heat Stress" : "Optimal");
        String aiRecommendation = avgMoisture < 35 ? "Increase irrigation across fields." : "Conditions are stable. Maintain current schedule.";

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("temperature", Math.round(avgTemp * 10.0) / 10.0);
        summary.put("soilMoisture", Math.round(avgMoisture));
        summary.put("cropHealth", cropHealth);
        summary.put("sensors", onlineSensors);
        summary.put("totalFields", sensors.size());
        summary.put("humidity", 62);
        summary.put("nitrogen", Math.round(avgNitrogen * 10.0) / 10.0);
        summary.put("ph", Math.round(avgPh * 10.0) / 10.0);
        summary.put("aiRecommendation", aiRecommendation);
        summary.put("activeAlerts", activeAlerts);

        return summary;
    }
}
