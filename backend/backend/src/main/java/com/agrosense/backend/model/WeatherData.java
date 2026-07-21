package com.agrosense.backend.model;

public class WeatherData {
    private int temp;
    private String condition;
    private int humidity;
    private String wind;
    private int rainProb;
    private int soilMoisture;
    private int uvIndex;
    private double evapotranspiration;

    public WeatherData() {}

    public WeatherData(int temp, String condition, int humidity, String wind,
                       int rainProb, int soilMoisture, int uvIndex, double evapotranspiration) {
        this.temp = temp;
        this.condition = condition;
        this.humidity = humidity;
        this.wind = wind;
        this.rainProb = rainProb;
        this.soilMoisture = soilMoisture;
        this.uvIndex = uvIndex;
        this.evapotranspiration = evapotranspiration;
    }

    public int getTemp() { return temp; }
    public void setTemp(int temp) { this.temp = temp; }

    public String getCondition() { return condition; }
    public void setCondition(String condition) { this.condition = condition; }

    public int getHumidity() { return humidity; }
    public void setHumidity(int humidity) { this.humidity = humidity; }

    public String getWind() { return wind; }
    public void setWind(String wind) { this.wind = wind; }

    public int getRainProb() { return rainProb; }
    public void setRainProb(int rainProb) { this.rainProb = rainProb; }

    public int getSoilMoisture() { return soilMoisture; }
    public void setSoilMoisture(int soilMoisture) { this.soilMoisture = soilMoisture; }

    public int getUvIndex() { return uvIndex; }
    public void setUvIndex(int uvIndex) { this.uvIndex = uvIndex; }

    public double getEvapotranspiration() { return evapotranspiration; }
    public void setEvapotranspiration(double evapotranspiration) { this.evapotranspiration = evapotranspiration; }
}
