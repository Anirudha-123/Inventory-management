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

import com.example.Inventory_mgmt.entity.Warehouse;
import com.example.Inventory_mgmt.service.WarehouseService;

@RestController
@RequestMapping("/warehouses")
public class WarehouseController {

	
	@Autowired
	private WarehouseService warehouseService;
	
	
	@GetMapping
     public List<Warehouse> getAllWarehouses(){
		
		return  warehouseService.getAllWarehouses();
	}
	
	
	@GetMapping("/{id}")
	 public Warehouse getWarehouseById(@PathVariable Long id){
			
			return  warehouseService.getWarehouseById(id);
					
		}
	
	
	@PostMapping
	 public Warehouse addWarehouse(@RequestBody Warehouse warehouse){
	  		
	  		return  warehouseService.addWarehouse(warehouse);
	  				
	  	}
	
	
	 @PutMapping("/{id}")
	  public Warehouse updateWarehouse(@PathVariable Long id,@RequestBody Warehouse warehouse){
  		
    	 
    	  
    		return  warehouseService.updateWarehouse(id ,warehouse);
    				
    	}
	 
	 
	 @DeleteMapping("/{id}")
	 public void deleteWarehouse(@PathVariable Long id){
 		
		  warehouseService.deleteWarehouse(id);
				
	}

      

     
     
     
}
