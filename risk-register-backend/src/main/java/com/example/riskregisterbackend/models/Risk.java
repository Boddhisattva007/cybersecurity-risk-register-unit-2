package com.example.riskregisterbackend.models;

import jakarta.persistence.*;

@Entity
public class Risk {

    // Fields/Columns:
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="risk_id")
    private int riskId;
    @ManyToOne(fetch=FetchType.LAZY)
    private Asset asset;
    @Column(name="threat")
    private String threat;
    @Column(name="vulnerability")
    private String vulnerability;
    @Column(name="description")
    private String description;
    @Column(name="likelihood")
    private int likelihood;
    @Column(name="impact")
    private int impact;
    @Column(name="mitigation")
    private String mitigation;
    @Column(name="status")
    private String status;
    @Column(name="risk_owner")
    private String riskOwner;

    // Default Risk Constructor:
    public Risk () {};

    // Constructor With Parameters:
    public Risk(Asset asset, String threat, String vulnerability, String description,
                int likelihood, int impact, String mitigation, String status, String riskOwner) {
        this.asset = asset;
        this.threat = threat;
        this.vulnerability = vulnerability;
        this.description = description;
        this.likelihood = likelihood;
        this.impact = impact;
        this.mitigation = mitigation;
        this.status = status;
        this.riskOwner = riskOwner;
    }


    // Getters:
    public int getRiskId() {
        return riskId;
    }

    public Asset getAsset() {
        return asset;
    }

    public String getThreat() {
        return threat;
    }

    public String getVulnerability() {
        return vulnerability;
    }

    public String getDescription() {
        return description;
    }

    public int getLikelihood() {
        return likelihood;
    }

    public int getImpact() {
        return impact;
    }

    public String getMitigation() {
        return mitigation;
    }

    public String getStatus() {
        return status;
    }

    public String getRiskOwner() {
        return riskOwner;
    }

    // Setters:
    public void setRiskId(int riskId) {
        this.riskId = riskId;
    }

    public void setAsset(Asset asset) {
        this.asset = asset;
    }

    public void setThreat(String threat) {
        this.threat = threat;
    }

    public void setVulnerability(String vulnerability) {
        this.vulnerability = vulnerability;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setLikelihood(int likelihood) {
        this.likelihood = likelihood;
    }

    public void setImpact(int impact) {
        this.impact = impact;
    }

    public void setMitigation(String mitigation) {
        this.mitigation = mitigation;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setRiskOwner(String riskOwner) {
        this.riskOwner = riskOwner;
    }


    // Calculates Risk Score:
    public int getRiskScore() {

        return likelihood * impact;

    }

    // Risk Score Severity Calculation:
    public String getSeverity() {

        int riskScore = getRiskScore();

        if (riskScore <= 4) {
            return "Low";
        } else if (riskScore <= 9) {
            return "Moderate";
        } else if (riskScore <= 16) {
            return "High";
        } else {
            return "Critical";
        }

    }
}
