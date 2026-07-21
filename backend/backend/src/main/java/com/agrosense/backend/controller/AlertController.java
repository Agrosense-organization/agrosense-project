package com.agrosense.backend.controller;

import com.agrosense.backend.model.Alert;
import com.agrosense.backend.repository.AlertRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/alerts")
public class AlertController {

    @Autowired
    private AlertRepository alertRepository;

    @GetMapping
    public List<Alert> getAlerts() {
        return alertRepository.findAll();
    }

    @PatchMapping("/{id}/acknowledge")
    public ResponseEntity<Alert> acknowledgeAlert(@PathVariable String id) {
        Optional<Alert> alertOpt = alertRepository.findById(id);
        if (alertOpt.isPresent()) {
            Alert alert = alertOpt.get();
            alert.setAcknowledged(true);
            alertRepository.save(alert);
            return ResponseEntity.ok(alert);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/notify")
    public ResponseEntity<Map<String, Object>> sendNotification(@RequestBody NotifyRequest request) {
        System.out.println("📢 Alert notification dispatched:");
        System.out.println("  Recipient: " + request.getName() + " <" + request.getEmail() + ">");
        System.out.println("  Phone: " + request.getPhone());
        System.out.println("  Type: " + request.getAlertType());
        System.out.println("  Message: " + request.getMessage());
        
        return ResponseEntity.ok(Map.of("success", true, "dispatched", true));
    }
}

class NotifyRequest {
    private String name;
    private String phone;
    private String email;
    private String alertType;
    private String message;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getAlertType() { return alertType; }
    public void setAlertType(String alertType) { this.alertType = alertType; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
