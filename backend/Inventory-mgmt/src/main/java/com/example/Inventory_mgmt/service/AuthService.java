package com.example.Inventory_mgmt.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.Inventory_mgmt.dto.LoginRequest;
import com.example.Inventory_mgmt.dto.LoginResponse;
import com.example.Inventory_mgmt.entity.User;
import com.example.Inventory_mgmt.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    
    
    // REGISTER

    public User register(User user) {

        // CHECK EMAIL EXISTS

        if(userRepository.findByEmail(
                user.getEmail()).isPresent()) {

            throw new RuntimeException(
                    "Email already exists");
        }

        // ENCODE PASSWORD

        user.setPassword(
                passwordEncoder.encode(
                        user.getPassword()));

        // DEFAULT ROLE

        if(user.getRole() == null) {

            user.setRole("PURCHASE_MANAGER");
        }

        return userRepository.save(user);
    }

    
    
    // LOGIN

    public LoginResponse login(
            LoginRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid Email"));



        // PASSWORD CHECK

        boolean isMatch =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword());



        if(!isMatch) {

            throw new RuntimeException(
                    "Invalid Password");
        }



        // GENERATE TOKEN

        String token =
                jwtService.generateToken(
                        user.getEmail(),
                        user.getRole());



        return new LoginResponse(
                token,
                user.getRole());
    }
}