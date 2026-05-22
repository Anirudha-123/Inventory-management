package com.example.Inventory_mgmt.dto;

import java.util.List;

public class PurchaseOrderRequestDTO {
	
	
	private Long vendorId;
	
	private List<PurchaseOrderItemDto> items;

	public Long getVendorId() {
		return vendorId;
	}

	public void setVendorId(Long vendorId) {
		this.vendorId = vendorId;
	}

	public List<PurchaseOrderItemDto> getItems() {
		return items;
	}

	public void setItems(List<PurchaseOrderItemDto> items) {
		this.items = items;
	}
	
	

}
