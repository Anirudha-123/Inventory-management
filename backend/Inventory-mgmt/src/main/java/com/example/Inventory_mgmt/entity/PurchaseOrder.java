package com.example.Inventory_mgmt.entity;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "purchase_orders")
public class PurchaseOrder {
	
	
	 @Id
	 @GeneratedValue(strategy =  GenerationType.IDENTITY)
	 private Long id;
	 
	 @ManyToOne
	    @JoinColumn(name = "vendor_id")
	 private Vendor vendor;
	 
	 private LocalDate orderDate;
	 
	 private String status;
	 
	 private double totalAmount;
	 
	 
	 
	 @JsonManagedReference
	 @OneToMany(
			    mappedBy = "purchaseOrder",
			    cascade = CascadeType.ALL,
			    orphanRemoval = true
			)
			private List<PurchaseOrderItem> items =
			        new ArrayList<>();

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Vendor getVendor() {
		return vendor;
	}

	public void setVendor(Vendor vendor) {
		this.vendor = vendor;
	}

	public LocalDate getOrderDate() {
		return orderDate;
	}

	public void setOrderDate(LocalDate orderDate) {
		this.orderDate = orderDate;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public double getTotalAmount() {
		return totalAmount;
	}

	public void setTotalAmount(double totalAmount) {
		this.totalAmount = totalAmount;
	}

	public List<PurchaseOrderItem> getItems() {
		return items;
	}

	public void setItems(List<PurchaseOrderItem> items) {
		this.items = items;
	}

	public PurchaseOrder() {
		super();
		// TODO Auto-generated constructor stub
	}

	public PurchaseOrder(Long id, Vendor vendor, LocalDate orderDate, String status, double totalAmount,
			List<PurchaseOrderItem> items) {
		super();
		this.id = id;
		this.vendor = vendor;
		this.orderDate = orderDate;
		this.status = status;
		this.totalAmount = totalAmount;
		this.items = items;
	}
	 
	 
	 

}
