package com.agrosense.backend.controller;

import com.agrosense.backend.model.SensorNode;
import com.agrosense.backend.repository.SensorNodeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SensorController {

    @Autowired
    private SensorNodeRepository sensorNodeRepository;

    @GetMapping("/sensors")
    public List<SensorNode> getSensors() {
        return sensorNodeRepository.findAll();
    }

    @GetMapping("/sensors/{id}")
    public ResponseEntity<SensorNode> getSensorById(@PathVariable String id) {
        return sensorNodeRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
