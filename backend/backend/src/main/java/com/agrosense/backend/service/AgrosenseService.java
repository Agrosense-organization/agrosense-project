package com.agrosense.backend.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class AgrosenseService {

    public String getStatus() {
        return "Service layer ready";
    }

    public List<Map<String, Object>> getSensorNodes() {
        List<Map<String, Object>> nodes = new ArrayList<>();

        nodes.add(buildNode("SN-01", "North Field (Wheat)", randomMoisture(35, 50), randomTemp(20, 24), randomPh(6.3, 6.8), 48, 18, 85));
        nodes.add(buildNode("SN-02", "South Greenhouse (Tomatoes)", randomMoisture(50, 65), randomTemp(22, 26), randomPh(6.0, 6.5), 55, 22, 90));
        nodes.add(buildNode("SN-03", "East Orchard (Apples)", randomMoisture(25, 35), randomTemp(23, 27), randomPh(5.6, 6.1), 30, 12, 65));

        return nodes;
    }

    public Map<String, Object> getDashboardSummary() {
        List<Map<String, Object>> nodes = getSensorNodes();

        double avgMoisture = nodes.stream()
                .mapToInt(n -> (int) n.get("soilMoisture"))
                .average()
                .orElse(0);

        int activeAlerts = (int) nodes.stream()
                .filter(n -> "Attention Required".equals(n.get("status")))
                .count();

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("temperature", randomTemp(25, 32));
        summary.put("soilMoisture", (int) Math.round(avgMoisture));
        summary.put("cropHealth", avgMoisture < 45 ? "Needs Water" : "Healthy");
        summary.put("sensors", nodes.size());
        summary.put("totalFields", nodes.size());
        summary.put("humidity", randomInt(60, 80));
        summary.put("nitrogen", round1(randomDouble(35, 55)));
        summary.put("ph", round1(randomDouble(6.0, 6.8)));
        summary.put("aiRecommendation", avgMoisture < 45
                ? "Increase irrigation in East Orchard"
                : "Field conditions are optimal");
        summary.put("activeAlerts", activeAlerts);

        return summary;
    }

    private Map<String, Object> buildNode(String id, String name, int moisture, int temp, double ph, int n, int p, int k) {
        Map<String, Object> node = new LinkedHashMap<>();
        node.put("id", id);
        node.put("name", name);
        node.put("status", moisture < 35 ? "Attention Required" : "Active");
        node.put("soilMoisture", moisture);
        node.put("soilTemp", temp);
        node.put("ph", ph);
        node.put("npk", Map.of("n", n, "p", p, "k", k));
        node.put("lastUpdate", "Just now");
        return node;
    }

    private int randomMoisture(int min, int max) {
        return randomInt(min, max);
    }

    private int randomTemp(int min, int max) {
        return randomInt(min, max);
    }

    private double randomPh(double min, double max) {
        return round1(randomDouble(min, max));
    }

    private int randomInt(int min, int max) {
        return ThreadLocalRandom.current().nextInt(min, max + 1);
    }

    private double randomDouble(double min, double max) {
        return ThreadLocalRandom.current().nextDouble(min, max);
    }

    private double round1(double value) {
        return Math.round(value * 10.0) / 10.0;
    }
}
