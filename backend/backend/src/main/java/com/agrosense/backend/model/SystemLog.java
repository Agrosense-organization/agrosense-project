package com.agrosense.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "system_logs")
public class SystemLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String time;
    private String event;
    private String type;

    public SystemLog() {}

    public SystemLog(String time, String event, String type) {
        this.time = time;
        this.event = event;
        this.type = type;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public String getEvent() { return event; }
    public void setEvent(String event) { this.event = event; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
}
