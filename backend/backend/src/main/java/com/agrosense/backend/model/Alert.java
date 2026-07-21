package com.agrosense.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "alerts")
public class Alert {

    @Id
    private String id;
    
    private String type;
    private String title;
    private String location;
    private String message;
    private String time;
    private boolean acknowledged;

    public Alert() {}

    public Alert(String id, String type, String title, String location, String message, String time, boolean acknowledged) {
        this.id = id;
        this.type = type;
        this.title = title;
        this.location = location;
        this.message = message;
        this.time = time;
        this.acknowledged = acknowledged;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public boolean isAcknowledged() { return acknowledged; }
    public void setAcknowledged(boolean acknowledged) { this.acknowledged = acknowledged; }
}
