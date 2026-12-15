package com.example.riskregisterbackend.controllers;

import com.example.riskregisterbackend.models.Risk;
import com.example.riskregisterbackend.repositories.RiskRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.HashMap;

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

    // Get risk summary totals:
    @GetMapping("/risks/summary")
    public HashMap<String, Integer> getRiskSummary() {

        List<Risk> risks = riskRepository.findAll();

        int totalRisks = risks.size();
        int openRisks = 0;
        int closedRisks = 0;
        int lowRisks = 0;
        int moderateRisks = 0;
        int highRisks = 0;
        int criticalRisks = 0;

        for (Risk risk : risks) {

            // Count risks by status.
            if ("Open".equals(risk.getStatus())) {
                openRisks++;
            } else if ("Closed".equals(risk.getStatus())) {
                closedRisks++;
            }

            // Count risks by severity.
            String severity = risk.getSeverity();

            if (severity.equals("Low")) {
                lowRisks++;
            } else if (severity.equals("Moderate")) {
                moderateRisks++;
            } else if (severity.equals("High")) {
                highRisks++;
            } else if (severity.equals("Critical")) {
                criticalRisks++;
            }

        }

        // Store totals in a HashMap.
        HashMap<String, Integer> summary = new HashMap<>();

        summary.put("totalRisks", totalRisks);
        summary.put("openRisks", openRisks);
        summary.put("closedRisks", closedRisks);
        summary.put("lowRisks", lowRisks);
        summary.put("moderateRisks", moderateRisks);
        summary.put("highRisks", highRisks);
        summary.put("criticalRisks", criticalRisks);

        return summary;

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
