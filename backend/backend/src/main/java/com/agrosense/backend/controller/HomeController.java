package com.agrosense.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "AgroSense Backend is Running!";
    }

    @GetMapping("/api/test")
    public String test() {
        return "Backend Connected Successfully!";
    }
}