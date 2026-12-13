package com.example.riskregisterbackend.controllers;

import com.example.riskregisterbackend.models.Risk;
import com.example.riskregisterbackend.repositories.RiskRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // Note: Necessary to resolve CORS error and allows for cross-origin requests from the local React development server.
public class RiskController {

    // Risk repository:
    private final RiskRepository riskRepository;

    // Risk constructor:
    public RiskController(RiskRepository riskRepository) {

        this.riskRepository=riskRepository;
    }

    // Get all risks:
    @GetMapping("/risks")
    public List<Risk> getRisks(){
        return riskRepository.findAll();

    }

    // Get risk:
    @GetMapping("/risks/{id}")
    public Risk getRisk(@PathVariable int id) {
        return riskRepository.findById(id).orElse(null);
    }

    // Create risk:
    @PostMapping("/risks")
    public Risk createRisk(@RequestBody Risk risk) {

        return riskRepository.save(risk);
    }

    // Update risk:
    @PutMapping("/risks/{id}")
    public Risk updateRisk(@PathVariable int id, @RequestBody Risk risk) {
        risk.setRiskId(id);
        return riskRepository.save(risk);
    }

    // Delete risk:
    @DeleteMapping("/risks/{id}")
    public void deleteRisk(@PathVariable int id) {
        riskRepository.deleteById(id);

    }
}
