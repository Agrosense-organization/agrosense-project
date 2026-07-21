package com.agrosense.backend.controller;

import com.agrosense.backend.model.AppUser;
import com.agrosense.backend.model.SystemLog;
import com.agrosense.backend.repository.AppUserRepository;
import com.agrosense.backend.repository.SystemLogRepository;
import com.agrosense.backend.repository.SensorNodeRepository;
import com.agrosense.backend.repository.AlertRepository;
import com.agrosense.backend.model.SensorNode;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AppUserRepository appUserRepository;
    
    @Autowired
    private SystemLogRepository systemLogRepository;

    @Autowired
    private SensorNodeRepository sensorNodeRepository;

    @Autowired
    private AlertRepository alertRepository;

    @GetMapping("/metrics")
    public Map<String, Object> getPlatformMetrics() {
        List<SensorNode> sensors = sensorNodeRepository.findAll();
        double avgTemp = sensors.stream().mapToDouble(SensorNode::getSoilTemp).average().orElse(25.0);
        double avgMoisture = sensors.stream().mapToDouble(SensorNode::getSoilMoisture).average().orElse(45.0);
        long activeAlerts = alertRepository.findAll().stream().filter(a -> !a.isAcknowledged()).count();
        long onlineSensors = sensors.stream().filter(s -> "Active".equals(s.getStatus())).count();

        Map<String, Object> metrics = new LinkedHashMap<>();
        metrics.put("temperature", Math.round(avgTemp));
        metrics.put("soilMoisture", Math.round(avgMoisture));
        metrics.put("humidity", 65); // Hardcoded or calculated
        metrics.put("activeAlerts", activeAlerts);
        metrics.put("totalSensors", sensors.size());
        metrics.put("onlineSensors", onlineSensors);
        metrics.put("totalUsers", appUserRepository.count());
        metrics.put("dataPoints", 12847 + (Math.random() * 200));
        metrics.put("uptime", "99.9");
        return metrics;
    }

    @GetMapping("/users")
    public List<AppUser> getUsers() {
        return appUserRepository.findAll();
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Map<String, Object>> deleteUser(@PathVariable Long id) {
        if (appUserRepository.existsById(id)) {
            appUserRepository.deleteById(id);
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("success", true);
            response.put("message", "User " + id + " removed");
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/logs")
    public List<SystemLog> getActivityLogs() {
        return systemLogRepository.findAll();
    }
}
