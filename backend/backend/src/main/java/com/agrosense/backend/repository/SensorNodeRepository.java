package com.agrosense.backend.repository;

import com.agrosense.backend.model.SensorNode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SensorNodeRepository extends JpaRepository<SensorNode, String> {
}
