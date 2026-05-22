package com.example.Inventory_mgmt.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Inventory_mgmt.entity.Product;
import com.example.Inventory_mgmt.repository.ProductRepository;

@Service
public class ProductService {
	
	
	@Autowired
	private ProductRepository productRepo;
	
	
	public List<Product> getAllProducts(){
		
		 return productRepo.findAll();
	}
	
	
	public Product getProductById(Long id){

	     return productRepo.findById(id)
	             .orElseThrow(() -> new RuntimeException("Product not found"));
	}
	
	public Product addProduct(Product product){

	     return productRepo.save(product);
	             
	}
	
	
	public Product  updateProduct(Long id, Product product){

	    Product existing = getProductById(id);
	    
	    existing.setProductName(product.getProductName());
	    existing.setCategory(product.getCategory());
	    existing.setPrice(product.getPrice());
	    existing.setQuantity(product.getQuantity());
	    existing.setSkuCode(product.getSkuCode());
	    
	    return productRepo.save(existing);
	             
	}
	
	public void deleteProduct(Long id){

	     productRepo.deleteById(id);
	             
	}

}
