package com.example.Inventory_mgmt.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Inventory_mgmt.entity.Vendor;

public interface VendorRepository extends JpaRepository<Vendor, Long>{

}
