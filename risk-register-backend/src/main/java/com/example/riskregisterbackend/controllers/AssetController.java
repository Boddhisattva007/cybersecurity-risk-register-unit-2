package com.example.riskregisterbackend.controllers;

import com.example.riskregisterbackend.models.Asset;
import com.example.riskregisterbackend.repositories.AssetRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // Note: Necessary to resolve CORS error and allows for cross-origin requests from the local React development server.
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
    @GetMapping("/assets/{id}")
    public Asset getAsset(@PathVariable int id) {
        return assetRepository.findById(id).orElse(null);
    }

    // Post asset:
    @PostMapping("/assets")
    public Asset createAsset(@RequestBody Asset asset) {
        return assetRepository.save(asset);
    }
}
