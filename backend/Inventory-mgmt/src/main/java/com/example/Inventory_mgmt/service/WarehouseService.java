package com.example.Inventory_mgmt.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Inventory_mgmt.entity.Warehouse;
import com.example.Inventory_mgmt.repository.WarehouseRepository;

@Service
public class WarehouseService {
	
	
	@Autowired
	private WarehouseRepository warehouseRepo;
	
	public List<Warehouse> getAllWarehouses(){
		
		return  warehouseRepo.findAll();
	}
	
	
      public Warehouse getWarehouseById(Long id){
		
		return  warehouseRepo.findById(id)
				.orElseThrow(() -> new RuntimeException("warehouse not found"));
	}
      
      public Warehouse addWarehouse(Warehouse warehouse){
  		
  		return  warehouseRepo.save(warehouse);
  				
  	}
      
      
      public Warehouse updateWarehouse(Long id,Warehouse warehouse){
    		
    	  Warehouse existing = getWarehouseById(id);
    	  
    	  existing.setWarehouseName(warehouse.getWarehouseName());
    	  existing.setLocation(warehouse.getLocation());
    	  
    	  
    	  
    		return  warehouseRepo.save(existing);
    				
    	}
      
      public void deleteWarehouse(Long id){
    		
    		  warehouseRepo.deleteById(id);
    				
    	}

}
