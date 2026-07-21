package com.agrosense.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "sensor_nodes")
public class SensorNode {

    @Id
    private String id;
    
    private String name;
    private String status;
    private double soilMoisture;
    private double soilTemp;
    private double ph;
    private double nitrogen;
    private double phosphorus;
    private double potassium;
    private int battery;
    private String lastUpdate;
    private String firmware;
    private int readings;
    private String uptime;

    public SensorNode() {}

    public SensorNode(String id, String name, String status, double soilMoisture,
                      double soilTemp, double ph, double nitrogen, double phosphorus,
                      double potassium, int battery, String lastUpdate, String firmware,
                      int readings, String uptime) {
        this.id = id;
        this.name = name;
        this.status = status;
        this.soilMoisture = soilMoisture;
        this.soilTemp = soilTemp;
        this.ph = ph;
        this.nitrogen = nitrogen;
        this.phosphorus = phosphorus;
        this.potassium = potassium;
        this.battery = battery;
        this.lastUpdate = lastUpdate;
        this.firmware = firmware;
        this.readings = readings;
        this.uptime = uptime;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public double getSoilMoisture() { return soilMoisture; }
    public void setSoilMoisture(double soilMoisture) { this.soilMoisture = soilMoisture; }

    public double getSoilTemp() { return soilTemp; }
    public void setSoilTemp(double soilTemp) { this.soilTemp = soilTemp; }

    public double getPh() { return ph; }
    public void setPh(double ph) { this.ph = ph; }

    public double getNitrogen() { return nitrogen; }
    public void setNitrogen(double nitrogen) { this.nitrogen = nitrogen; }

    public double getPhosphorus() { return phosphorus; }
    public void setPhosphorus(double phosphorus) { this.phosphorus = phosphorus; }

    public double getPotassium() { return potassium; }
    public void setPotassium(double potassium) { this.potassium = potassium; }

    public int getBattery() { return battery; }
    public void setBattery(int battery) { this.battery = battery; }

    public String getLastUpdate() { return lastUpdate; }
    public void setLastUpdate(String lastUpdate) { this.lastUpdate = lastUpdate; }

    public String getFirmware() { return firmware; }
    public void setFirmware(String firmware) { this.firmware = firmware; }

    public int getReadings() { return readings; }
    public void setReadings(int readings) { this.readings = readings; }

    public String getUptime() { return uptime; }
    public void setUptime(String uptime) { this.uptime = uptime; }
}
