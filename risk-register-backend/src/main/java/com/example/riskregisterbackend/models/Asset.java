package com.example.riskregisterbackend.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Asset {

    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)

    // fields/columns
    @Column(name="asset_id")
    private int assetId;
    @Column(name="asset_name")
    private String assetName;

    // default asset constructor
    public Asset () {};

    public Asset (String assetName) {

        this.assetName = assetName;

    }

    // getters and setters for assetId and assetName
    public int getAssetId() {
        return assetId;
    }

    public String getAssetName() {
        return assetName;
    }

    public void setAssetId(int assetId) {
        this.assetId = assetId;
    }

    public void setAssetName(String assetName) {
        this.assetName = assetName;
    }
}
