//package com.example.Inventory_mgmt.service;
//
//import java.security.Key;
//import java.util.Date;
//
//import org.springframework.stereotype.Service;
//
//import io.jsonwebtoken.Jwts;
//import io.jsonwebtoken.SignatureAlgorithm;
//import io.jsonwebtoken.security.Keys;
//
//@Service
//public class JwtService {
//
//    // MINIMUM 32 CHARACTERS REQUIRED
//    private final String SECRET =
//            "inventorymanagementsystemsecretkey12345";
//
//
//
//    private final Key key =
//            Keys.hmacShaKeyFor(
//                    SECRET.getBytes()
//            );
//
//
//
//    public String generateToken(
//            String email,
//            String role) {
//
//        return Jwts.builder()
//
//                .setSubject(email)
//
//                .claim("role", role)
//
//                .setIssuedAt(new Date())
//
//                .setExpiration(
//                        new Date(
//                                System.currentTimeMillis()
//                                        + 1000 * 60 * 60 * 10
//                        )
//                )
//
//                .signWith(
//                        key,
//                        SignatureAlgorithm.HS256
//                )
//
//                .compact();
//    }
//}


package com.example.Inventory_mgmt.service;

import java.security.Key;
import java.util.Date;

import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

    private final String SECRET =
            "inventorymanagementsystemsecretkey12345";

    private final Key key =
            Keys.hmacShaKeyFor(
                    SECRET.getBytes()
            );



    public String generateToken(
            String email,
            String role) {

        return Jwts.builder()

                .setSubject(email)

                .claim("role", role)

                .setIssuedAt(new Date())

                .setExpiration(
                        new Date(
                                System.currentTimeMillis()
                                        + 1000 * 60 * 60 * 10
                        )
                )

                .signWith(
                        key,
                        SignatureAlgorithm.HS256
                )

                .compact();
    }



    // VALIDATE + READ TOKEN

    public Claims extractClaims(String token){

        return Jwts.parserBuilder()

                .setSigningKey(key)

                .build()

                .parseClaimsJws(token)

                .getBody();
    }



    public String extractEmail(String token){

        return extractClaims(token)
                .getSubject();
    }



    public String extractRole(String token){

        return extractClaims(token)
                .get("role", String.class);
    }
}