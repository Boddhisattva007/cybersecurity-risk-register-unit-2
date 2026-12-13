package com.example.riskregisterbackend.repositories;

import com.example.riskregisterbackend.models.Risk;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RiskRepository extends JpaRepository <Risk, Integer> {

}
