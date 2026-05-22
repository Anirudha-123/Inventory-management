package com.example.Inventory_mgmt.service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Inventory_mgmt.dto.PurchaseOrderItemDto;
import com.example.Inventory_mgmt.dto.PurchaseOrderRequestDTO;
import com.example.Inventory_mgmt.entity.Product;
import com.example.Inventory_mgmt.entity.PurchaseOrder;
import com.example.Inventory_mgmt.entity.PurchaseOrderItem;
import com.example.Inventory_mgmt.entity.Vendor;
import com.example.Inventory_mgmt.repository.ProductRepository;
import com.example.Inventory_mgmt.repository.PurchaseOrderRepository;
import com.example.Inventory_mgmt.repository.VendorRepository;

@Service
public class PurchaseOrderService {

    @Autowired
    private PurchaseOrderRepository purchaseOrderRepository;

    @Autowired
    private VendorRepository vendorRepository;

    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private EmailService emailService;

    public PurchaseOrder createPurchaseOrder(
            PurchaseOrderRequestDTO dto) {

        // STEP 1
        // Find Vendor from DB using vendorId

        Vendor vendor = vendorRepository
                .findById(dto.getVendorId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Vendor not found"));



        // STEP 2
        // Create Purchase Order object

        PurchaseOrder purchaseOrder =
                new PurchaseOrder();



        // STEP 3
        // Set vendor

        purchaseOrder.setVendor(vendor);



        // STEP 4
        // Set order date

        purchaseOrder.setOrderDate(
                LocalDate.now());



        // STEP 5
        // Initial status

        purchaseOrder.setStatus("CREATED");



        // STEP 6
        // Create list for PO Items

        List<PurchaseOrderItem> poItems =
                new ArrayList<>();



        // STEP 7
        // Total amount variable

        double totalAmount = 0;



        // STEP 8
        // Loop through DTO items

        for(PurchaseOrderItemDto itemDto :
                dto.getItems()) {



            // STEP 9
            // Find Product using productId

            Product product = productRepository
                    .findById(
                            itemDto.getProductId())
                    .orElseThrow(() ->
                            new RuntimeException(
                                    "Product not found"));



            // STEP 10
            // Create PurchaseOrderItem

            PurchaseOrderItem poItem =
                    new PurchaseOrderItem();



            // STEP 11
            // Set Purchase Order

            poItem.setPurchaseOrder(
                    purchaseOrder);



            // STEP 12
            // Set Product

            poItem.setProduct(product);



            // STEP 13
            // Set Quantity

            poItem.setQuantity(
                    itemDto.getQuantity());



            // STEP 14
            // Set Price

            poItem.setPrice(
                    itemDto.getPrice());



            // STEP 15
            // Add item total to overall total

            totalAmount +=
                    itemDto.getQuantity()
                    * itemDto.getPrice();



            // STEP 16
            // Add item to list

            poItems.add(poItem);
        }



        // STEP 17
        // Set all items into PO

        purchaseOrder.setItems(poItems);



        // STEP 18
        // Set total amount

        purchaseOrder.setTotalAmount(
                totalAmount);



        // STEP 19
        // Save Purchase Order

        return purchaseOrderRepository
                .save(purchaseOrder);
    }
    
    
    
    public PurchaseOrder sendPurchaseOrder(Long poId) {

        // STEP 1
        PurchaseOrder po = purchaseOrderRepository
                .findById(poId)
                .orElseThrow(() ->
                        new RuntimeException("PO not found"));



        // STEP 2
        StringBuilder emailBody =
                new StringBuilder();

        emailBody.append("Purchase Order ID: ")
                .append(po.getId())
                .append("\n");

        emailBody.append("Order Date: ")
                .append(po.getOrderDate())
                .append("\n\n");



        emailBody.append("Items:\n");



        // STEP 3
        for(PurchaseOrderItem item : po.getItems()) {

            emailBody.append(
                    item.getProduct().getProductName())
                    .append(" | Qty: ")
                    .append(item.getQuantity())
                    .append(" | Price: ")
                    .append(item.getPrice())
                    .append("\n");
        }



        emailBody.append("\nTotal Amount: ")
                .append(po.getTotalAmount());



        // STEP 4
        emailService.sendEmail(
                po.getVendor().getEmail(),
                "Purchase Order #" + po.getId(),
                emailBody.toString());



        // STEP 5
        po.setStatus("SENT");



        // STEP 6
        return purchaseOrderRepository.save(po);
    }
    
    public PurchaseOrder acceptPurchaseOrder(Long id) {

        PurchaseOrder po = purchaseOrderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("PO not found"));

        po.setStatus("ACCEPTED");

        return purchaseOrderRepository.save(po);
    }
    
    public PurchaseOrder rejectPurchaseOrder(Long id) {

        PurchaseOrder po = purchaseOrderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("PO not found"));

        po.setStatus("REJECTED");

        return purchaseOrderRepository.save(po);
    }
    
    
    public PurchaseOrder receivePurchaseOrder(Long id) {

        PurchaseOrder po = purchaseOrderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("PO not found"));

        if (!po.getStatus().equals("ACCEPTED")) {

            throw new RuntimeException("Only ACCEPTED orders can be received");
        }

        for (PurchaseOrderItem item : po.getItems()) {

            Product product = item.getProduct();

            product.setQuantity(
                    product.getQuantity() + item.getQuantity()
            );

            // SAVE UPDATED PRODUCT STOCK
            productRepository.save(product);
        }

        po.setStatus("RECEIVED");

        return purchaseOrderRepository.save(po);
    }
    
    
 // GET ALL PURCHASE ORDERS
    public List<PurchaseOrder> getAllPurchaseOrders() {

        return purchaseOrderRepository.findAll();
    }


    // GET SINGLE PURCHASE ORDER
    public PurchaseOrder getPurchaseOrderById(Long id) {

        return purchaseOrderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("PO not found"));
    }
    
    public PurchaseOrder updatePurchaseOrder(
            Long id,
            PurchaseOrderRequestDTO dto) {

        PurchaseOrder po = purchaseOrderRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException("PO not found"));



        // ONLY CREATED PO CAN UPDATE

        if (!po.getStatus().equals("CREATED")) {

            throw new RuntimeException(
                    "Only CREATED PO can be updated");
        }



        Vendor vendor = vendorRepository
                .findById(dto.getVendorId())
                .orElseThrow(() ->
                        new RuntimeException("Vendor not found"));

        po.setVendor(vendor);



        // CLEAR OLD ITEMS

        po.getItems().clear();



        double totalAmount = 0;



        for (PurchaseOrderItemDto itemDto : dto.getItems()) {

            Product product = productRepository
                    .findById(itemDto.getProductId())
                    .orElseThrow(() ->
                            new RuntimeException("Product not found"));



            PurchaseOrderItem item =
                    new PurchaseOrderItem();

            item.setPurchaseOrder(po);

            item.setProduct(product);

            item.setQuantity(itemDto.getQuantity());

            item.setPrice(itemDto.getPrice());



            totalAmount +=
                    itemDto.getQuantity()
                    * itemDto.getPrice();



            // ADD INTO EXISTING LIST

            po.getItems().add(item);
        }



        po.setTotalAmount(totalAmount);



        return purchaseOrderRepository.save(po);
    }
}