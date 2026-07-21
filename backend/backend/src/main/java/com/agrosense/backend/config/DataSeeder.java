package com.agrosense.backend.config;

import com.agrosense.backend.model.Alert;
import com.agrosense.backend.model.AppUser;
import com.agrosense.backend.model.SensorNode;
import com.agrosense.backend.model.SystemLog;
import com.agrosense.backend.repository.AlertRepository;
import com.agrosense.backend.repository.AppUserRepository;
import com.agrosense.backend.repository.SensorNodeRepository;
import com.agrosense.backend.repository.SystemLogRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner seedDatabase(
            SensorNodeRepository sensorNodeRepository,
            AlertRepository alertRepository,
            AppUserRepository appUserRepository,
            SystemLogRepository systemLogRepository) {
        
        return args -> {
            // Seed Sensor Nodes
            if (sensorNodeRepository.count() == 0) {
                sensorNodeRepository.saveAll(Arrays.asList(
                    new SensorNode("SN-01", "North Field (Wheat)", "Active", 45, 22.5, 6.2, 42.1, 18.5, 82.0, 85, "Just now", "v2.1.4", 12543, "45d 12h"),
                    new SensorNode("SN-02", "South Greenhouse (Tomatoes)", "Active", 58, 24.1, 6.5, 55.0, 22.0, 78.5, 62, "2 mins ago", "v2.1.4", 9821, "30d 5h"),
                    new SensorNode("SN-03", "East Orchard (Apples)", "Attention Required", 32, 21.0, 5.8, 30.0, 15.2, 75.0, 14, "5 mins ago", "v2.1.3", 14201, "55d 2h")
                ));
            }

            // Seed Alerts
            if (alertRepository.count() == 0) {
                alertRepository.saveAll(Arrays.asList(
                    new Alert("101", "critical", "Low Soil Moisture", "East Orchard (Apples)", "Soil moisture dropped below 35% wilting threshold. Irrigation required.", "10 mins ago", false),
                    new Alert("102", "warning", "Low Battery Warning", "East Orchard (SN-03)", "Sensor node battery is at 14%. Replace battery within 48 hours.", "25 mins ago", false),
                    new Alert("103", "info", "Firmware Update Available", "North Field (SN-01)", "Firmware v2.1.5 is ready to install.", "1 hour ago", true),
                    new Alert("104", "warning", "High Wind Speeds Expected", "All Locations", "Winds exceeding 20km/h expected tomorrow. Secure loose equipment.", "2 hours ago", false)
                ));
            }

            // Seed Users
            if (appUserRepository.count() == 0) {
                appUserRepository.saveAll(Arrays.asList(
                    new AppUser("Kiran Varikallu", "kiran@agrosense.dev", "Admin", "Active", "Just now"),
                    new AppUser("Farmer User", "farmer@gmail.com", "Farmer", "Active", "2 hrs ago"),
                    new AppUser("Ravi Kumar", "ravi.kumar@outlook.com", "Agronomist", "Active", "1 day ago"),
                    new AppUser("Priya Sharma", "priya.sharma@gmail.com", "Viewer", "Inactive", "5 days ago")
                ));
            }

            // Seed System Logs
            if (systemLogRepository.count() == 0) {
                systemLogRepository.saveAll(Arrays.asList(
                    new SystemLog("21:04:12", "Sensor SN-01 transmitted soil moisture reading", "info"),
                    new SystemLog("20:58:33", "Alert triggered: Low moisture in East Orchard", "warning"),
                    new SystemLog("20:45:10", "User farmer@gmail.com signed in", "info"),
                    new SystemLog("20:30:01", "Sensor SN-03 went offline – battery critically low", "error"),
                    new SystemLog("19:15:44", "AI recommendation generated for North Field", "info"),
                    new SystemLog("18:50:22", "New user priya.sharma@gmail.com registered", "info")
                ));
            }
        };
    }
}
