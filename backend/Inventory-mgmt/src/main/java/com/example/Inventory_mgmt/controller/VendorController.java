package com.example.Inventory_mgmt.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Inventory_mgmt.entity.Vendor;
import com.example.Inventory_mgmt.service.VendorService;

@RestController
@RequestMapping("/api/vendors")
public class VendorController {
	
	
	 @Autowired
	 private VendorService vendorService;
	 
	 @GetMapping
     public List<Vendor> getAllVendors(){
		 
		 return  vendorService.getAllVendors();
	 }
	 
   
	 @GetMapping("/{id}")
	 public Vendor getVendorById(@PathVariable Long id){
		 
		 return  vendorService.getVendorById(id);
				 
	 }
	 
	 
	 @PostMapping
    public Vendor addVendor( @RequestBody Vendor vendor){
		 
		 return  vendorService.addVendor(vendor);
	 }
	 
	 
	 @PutMapping("/{id}")
	    public Vendor updateVendor(@PathVariable Long id, @RequestBody Vendor vendor){
			 
			 return  vendorService.updateVendor(id,vendor);
		 }
	 
	 
	 @DeleteMapping("/{id}")
	 public void deleteVendor(@PathVariable Long id){

	     vendorService.deleteVendor(id);
	             
	}
		 
	 
	 

}
