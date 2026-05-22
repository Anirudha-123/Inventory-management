package com.example.Inventory_mgmt.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Inventory_mgmt.entity.Warehouse;

public interface WarehouseRepository extends JpaRepository<Warehouse, Long> {

}
