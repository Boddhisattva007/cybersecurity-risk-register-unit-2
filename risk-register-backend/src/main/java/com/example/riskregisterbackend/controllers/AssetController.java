package com.example.riskregisterbackend.controllers;

import com.example.riskregisterbackend.models.Asset;
import com.example.riskregisterbackend.repositories.AssetRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class AssetController {

    // Asset Repository:
    private final AssetRepository assetRepository;

    // Asset Constructor:
    public AssetController (AssetRepository assetRepository) {

        this.assetRepository = assetRepository;
    }

    // Get all assets:
    @GetMapping("/assets")
    public List<Asset> getAssets(){
        return assetRepository.findAll();
    }

    // Get asset:
}
