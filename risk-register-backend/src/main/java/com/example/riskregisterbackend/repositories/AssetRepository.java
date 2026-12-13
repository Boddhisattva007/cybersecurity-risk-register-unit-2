package com.example.riskregisterbackend.repositories;

import com.example.riskregisterbackend.models.Asset;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AssetRepository extends JpaRepository <Asset, Integer> {


}
