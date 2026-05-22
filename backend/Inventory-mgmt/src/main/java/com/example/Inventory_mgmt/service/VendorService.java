package com.example.Inventory_mgmt.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Inventory_mgmt.entity.Vendor;
import com.example.Inventory_mgmt.repository.VendorRepository;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Service
public class VendorService {
	
	
	
	@Autowired
	private VendorRepository vendorRepo;
	
	 public List<Vendor> getAllVendors(){
		 
		 return  vendorRepo.findAll();
	 }
	 
	 
    public Vendor getVendorById(Long id){
		 
		 return  vendorRepo.findById(id)
				 .orElseThrow(() -> new RuntimeException("Vendor not found"));
	 }
	 
	 
   public Vendor addVendor(Vendor vendor){
		 
		 return  vendorRepo.save(vendor);
	 }
   
   public Vendor updateVendor(Long id,Vendor vendor){
		 
	   
	   
	   Vendor existing = getVendorById(id);
	   
	   existing.setVendorName(vendor.getVendorName());
	   existing.setEmail(vendor.getEmail());

	   existing.setPhone(vendor.getPhone());

	   existing.setAddress(vendor.getAddress());
	   existing.setGstNumber(vendor.getGstNumber());


	   
	   
	   
		 return  vendorRepo.save(existing);
	 }
	  
   public void deleteVendor(Long id){

	     vendorRepo.deleteById(id);
	             
	}

}
