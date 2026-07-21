package com.agrosense.backend.model;

public class DashboardSummary {
    private double temperature;
    private int soilMoisture;
    private String cropHealth;
    private int sensors;
    private int totalFields;
    private int humidity;
    private double nitrogen;
    private double ph;
    private String aiRecommendation;
    private int activeAlerts;

    public DashboardSummary() {}

    public DashboardSummary(double temperature, int soilMoisture, String cropHealth,
                             int sensors, int totalFields, int humidity,
                             double nitrogen, double ph, String aiRecommendation, int activeAlerts) {
        this.temperature = temperature;
        this.soilMoisture = soilMoisture;
        this.cropHealth = cropHealth;
        this.sensors = sensors;
        this.totalFields = totalFields;
        this.humidity = humidity;
        this.nitrogen = nitrogen;
        this.ph = ph;
        this.aiRecommendation = aiRecommendation;
        this.activeAlerts = activeAlerts;
    }

    public double getTemperature() { return temperature; }
    public void setTemperature(double temperature) { this.temperature = temperature; }

    public int getSoilMoisture() { return soilMoisture; }
    public void setSoilMoisture(int soilMoisture) { this.soilMoisture = soilMoisture; }

    public String getCropHealth() { return cropHealth; }
    public void setCropHealth(String cropHealth) { this.cropHealth = cropHealth; }

    public int getSensors() { return sensors; }
    public void setSensors(int sensors) { this.sensors = sensors; }

    public int getTotalFields() { return totalFields; }
    public void setTotalFields(int totalFields) { this.totalFields = totalFields; }

    public int getHumidity() { return humidity; }
    public void setHumidity(int humidity) { this.humidity = humidity; }

    public double getNitrogen() { return nitrogen; }
    public void setNitrogen(double nitrogen) { this.nitrogen = nitrogen; }

    public double getPh() { return ph; }
    public void setPh(double ph) { this.ph = ph; }

    public String getAiRecommendation() { return aiRecommendation; }
    public void setAiRecommendation(String aiRecommendation) { this.aiRecommendation = aiRecommendation; }

    public int getActiveAlerts() { return activeAlerts; }
    public void setActiveAlerts(int activeAlerts) { this.activeAlerts = activeAlerts; }
}
