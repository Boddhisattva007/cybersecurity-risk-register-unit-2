package com.example.riskregisterbackend.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Asset {

    // fields/columns
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    @Column(name="asset_id")
    private int assetId;
    @Column(name="asset_name")
    private String assetName;

    // default asset constructor:
    public Asset () {};

    // constructor with parameters:
    public Asset (String assetName) {

        this.assetName = assetName;

    }

    // Getters:
    public int getAssetId() {
        return assetId;
    }

    public String getAssetName() {
        return assetName;
    }

    // Setters:
    public void setAssetId(int assetId) {
        this.assetId = assetId;
    }

    public void setAssetName(String assetName) {
        this.assetName = assetName;
    }
}
