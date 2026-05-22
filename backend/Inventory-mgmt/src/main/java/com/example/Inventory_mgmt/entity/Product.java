	package com.example.Inventory_mgmt.entity;
	
	import jakarta.persistence.Entity;
	import jakarta.persistence.GeneratedValue;
	import jakarta.persistence.GenerationType;
	import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
	import lombok.Setter;
	
	
	
	@Entity
	
	@Table(name = "products")
	public class Product {
		
		
		public Product() {
			super();
			// TODO Auto-generated constructor stub
		}
		@Override
		public String toString() {
			return "Product [id=" + id + ", productName=" + productName + ", skuCode=" + skuCode + ", category="
					+ category + ", quantity=" + quantity + ", minimumStock=" + minimumStock + ", price=" + price + "]";
		}
		public Product(Long id, String productName, String skuCode, String category, Integer quantity,
				Integer minimumStock, double price) {
			super();
			this.id = id;
			this.productName = productName;
			this.skuCode = skuCode;
			this.category = category;
			this.quantity = quantity;
			this.minimumStock = minimumStock;
			this.price = price;
		}
		public Long getId() {
			return id;
		}
		public void setId(Long id) {
			this.id = id;
		}
		public String getProductName() {
			return productName;
		}
		public void setProductName(String productName) {
			this.productName = productName;
		}
		public String getSkuCode() {
			return skuCode;
		}
		public void setSkuCode(String skuCode) {
			this.skuCode = skuCode;
		}
		public String getCategory() {
			return category;
		}
		public void setCategory(String category) {
			this.category = category;
		}
		public Integer getQuantity() {
			return quantity;
		}
		public void setQuantity(Integer quantity) {
			this.quantity = quantity;
		}
		public Integer getMinimumStock() {
			return minimumStock;
		}
		public void setMinimumStock(Integer minimumStock) {
			this.minimumStock = minimumStock;
		}
		public double getPrice() {
			return price;
		}
		public void setPrice(double price) {
			this.price = price;
		}
		@Id
		@GeneratedValue(strategy = GenerationType.IDENTITY)
		private Long id;
		
		private String productName;
		private String skuCode;
		private String category;
		private Integer quantity;
		private Integer minimumStock;
		private double price;
	
	}
