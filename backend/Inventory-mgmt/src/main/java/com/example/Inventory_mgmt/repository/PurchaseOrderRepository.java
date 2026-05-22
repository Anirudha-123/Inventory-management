package com.example.Inventory_mgmt.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Inventory_mgmt.entity.PurchaseOrder;

public interface PurchaseOrderRepository  extends JpaRepository<PurchaseOrder, Long>{

}
