package com.agrosense.backend.entity;

public class SensorReading {
    private Long id;
    private String deviceName;
    private double value;

    public SensorReading() {
    }

    public SensorReading(Long id, String deviceName, double value) {
        this.id = id;
        this.deviceName = deviceName;
        this.value = value;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDeviceName() {
        return deviceName;
    }

    public void setDeviceName(String deviceName) {
        this.deviceName = deviceName;
    }

    public double getValue() {
        return value;
    }

    public void setValue(double value) {
        this.value = value;
    }
}
