package com.example.Inventory_mgmt.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.Inventory_mgmt.dto.PurchaseOrderRequestDTO;
import com.example.Inventory_mgmt.entity.PurchaseOrder;
import com.example.Inventory_mgmt.service.PurchaseOrderService;

@RestController
@RequestMapping("/api/purchase-orders")
@CrossOrigin("*")
public class PurchaseOrderController {

    @Autowired
    private PurchaseOrderService purchaseOrderService;


    // GET ALL
    @GetMapping
    public List<PurchaseOrder> getAllPurchaseOrders() {

        return purchaseOrderService.getAllPurchaseOrders();
    }


    // GET BY ID
    @GetMapping("/{id}")
    public PurchaseOrder getPurchaseOrderById(
            @PathVariable Long id) {

        return purchaseOrderService.getPurchaseOrderById(id);
    }


    // CREATE PO
    @PostMapping
    public PurchaseOrder createPurchaseOrder(
            @RequestBody PurchaseOrderRequestDTO dto) {

        return purchaseOrderService
                .createPurchaseOrder(dto);
    }


    // SEND PO
    @PutMapping("/{id}/send")
    public PurchaseOrder sendPurchaseOrder(
            @PathVariable Long id) {

        return purchaseOrderService
                .sendPurchaseOrder(id);
    }


    // ACCEPT PO
    @PutMapping("/{id}/accept")
    public PurchaseOrder acceptPurchaseOrder(
            @PathVariable Long id) {

        return purchaseOrderService
                .acceptPurchaseOrder(id);
    }


    // REJECT PO
    @PutMapping("/{id}/reject")
    public PurchaseOrder rejectPurchaseOrder(
            @PathVariable Long id) {

        return purchaseOrderService
                .rejectPurchaseOrder(id);
    }


    // RECEIVE PO
    @PutMapping("/{id}/receive")
    public PurchaseOrder receivePurchaseOrder(
            @PathVariable Long id) {

        return purchaseOrderService
                .receivePurchaseOrder(id);
    }
    
    @PutMapping("/{id}")
    public PurchaseOrder updatePurchaseOrder(
            @PathVariable Long id,
            @RequestBody PurchaseOrderRequestDTO dto) {

        return purchaseOrderService.updatePurchaseOrder(id, dto);
    }
}