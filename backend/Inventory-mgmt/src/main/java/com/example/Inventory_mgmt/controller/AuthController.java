package com.example.Inventory_mgmt.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.Inventory_mgmt.dto.LoginRequest;
import com.example.Inventory_mgmt.dto.LoginResponse;
import com.example.Inventory_mgmt.entity.User;
import com.example.Inventory_mgmt.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private AuthService authService;



    @PostMapping("/register")
    public User register(
            @RequestBody User user){

        

        return authService.register(user);
    }



    @PostMapping("/login")
    public LoginResponse login(
            @RequestBody LoginRequest request){

        return authService.login(request);
    }
}