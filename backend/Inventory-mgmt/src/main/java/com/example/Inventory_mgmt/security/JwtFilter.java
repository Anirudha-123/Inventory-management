//package com.example.Inventory_mgmt.security;
//
//import java.io.IOException;
//
//import org.springframework.stereotype.Component;
//
//import jakarta.servlet.Filter;
//import jakarta.servlet.FilterChain;
//import jakarta.servlet.ServletException;
//import jakarta.servlet.ServletRequest;
//import jakarta.servlet.ServletResponse;
//
//import jakarta.servlet.http.HttpServletRequest;
//import jakarta.servlet.http.HttpServletResponse;
//
//@Component
//public class JwtFilter implements Filter {
//
//    @Override
//    public void doFilter(
//            ServletRequest request,
//            ServletResponse response,
//            FilterChain chain)
//            throws IOException, ServletException {
//
//        HttpServletRequest req =
//                (HttpServletRequest) request;
//
//        HttpServletResponse res =
//                (HttpServletResponse) response;
//
//
//
//        String path =
//                req.getRequestURI();
//
//        System.out.println("PATH: " + path);
//
//
//
//        // ALLOW LOGIN + REGISTER
//
//        if (
//                path.contains("/api/auth/login")
//                ||
//                path.contains("/api/auth/register")
//        ) {
//
//            chain.doFilter(request, response);
//
//            return;
//        }
//
//
//
//        String authHeader =
//                req.getHeader("Authorization");
//
//
//
//        if (
//                authHeader == null
//                ||
//                !authHeader.startsWith("Bearer ")
//        ) {
//
//            res.sendError(
//                    HttpServletResponse.SC_UNAUTHORIZED,
//                    "Unauthorized"
//            );
//
//            return;
//        }
//
//
//
//        chain.doFilter(request, response);
//    }
//}


//
//package com.example.Inventory_mgmt.security;
//
//import java.io.IOException;
//import java.util.List;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
//
//import org.springframework.security.core.authority.SimpleGrantedAuthority;
//
//import org.springframework.security.core.context.SecurityContextHolder;
//
//import org.springframework.stereotype.Component;
//
//import org.springframework.web.filter.OncePerRequestFilter;
//
//import com.example.Inventory_mgmt.service.JwtService;
//
//import jakarta.servlet.FilterChain;
//import jakarta.servlet.ServletException;
//
//import jakarta.servlet.http.HttpServletRequest;
//import jakarta.servlet.http.HttpServletResponse;
//
//@Component
//public class JwtFilter extends OncePerRequestFilter {
//
//    @Autowired
//    private JwtService jwtService;
//
//
//
//    @Override
//    protected void doFilterInternal(
//            HttpServletRequest request,
//            HttpServletResponse response,
//            FilterChain filterChain)
//            throws ServletException, IOException {
//
//        String path =
//                request.getRequestURI();
//
//        System.out.println("PATH: " + path);
//
//
//
//        // PUBLIC APIs
//
//        if (
//                path.contains("/api/auth/login")
//                ||
//                path.contains("/api/auth/register")
//        ) {
//
//            filterChain.doFilter(request, response);
//
//            return;
//        }
//
//
//
//        String authHeader =
//                request.getHeader("Authorization");
//
//
//
//        if (
//                authHeader == null
//                ||
//                !authHeader.startsWith("Bearer ")
//        ) {
//
//            response.sendError(
//                    HttpServletResponse.SC_UNAUTHORIZED,
//                    "Unauthorized"
//            );
//
//            return;
//        }
//
//
//
//        try {
//
//            String token =
//                    authHeader.substring(7);
//
//
//
//            String email =
//                    jwtService.extractEmail(token);
//
//
//
//            String role =
//                    jwtService.extractRole(token);
//
//
//
//            UsernamePasswordAuthenticationToken authentication =
//                    new UsernamePasswordAuthenticationToken(
//                            email,
//                            null,
//                            List.of(
//                                    new SimpleGrantedAuthority(
//                                            "ROLE_" + role
//                                    )
//                            )
//                    );
//
//
//
//            SecurityContextHolder
//                    .getContext()
//                    .setAuthentication(authentication);
//
//
//
//        } catch (Exception e) {
//
//            response.sendError(
//                    HttpServletResponse.SC_UNAUTHORIZED,
//                    "Invalid Token"
//            );
//
//            return;
//        }
//
//
//
//        filterChain.doFilter(request, response);
//    }
//}

//
//package com.example.Inventory_mgmt.security;
//
//import java.io.IOException;
//
//import org.springframework.stereotype.Component;
//
//import jakarta.servlet.Filter;
//import jakarta.servlet.FilterChain;
//import jakarta.servlet.ServletException;
//import jakarta.servlet.ServletRequest;
//import jakarta.servlet.ServletResponse;
//
//import jakarta.servlet.http.HttpServletRequest;
//import jakarta.servlet.http.HttpServletResponse;
//
//@Component
//public class JwtFilter implements Filter {
//
//    @Override
//    public void doFilter(
//            ServletRequest request,
//            ServletResponse response,
//            FilterChain chain)
//            throws IOException, ServletException {
//
//        HttpServletRequest req =
//                (HttpServletRequest) request;
//
//        HttpServletResponse res =
//                (HttpServletResponse) response;
//
//
//
//        String path =
//                req.getRequestURI();
//
//        System.out.println("PATH: " + path);
//
//
//
//        // ALLOW OPTIONS REQUEST
//
//        if(req.getMethod().equals("OPTIONS")) {
//
//            chain.doFilter(request, response);
//
//            return;
//        }
//
//
//
//        // PUBLIC APIs
//
//        if (
//                path.contains("/api/auth/login")
//                ||
//                path.contains("/api/auth/register")
//        ) {
//
//            chain.doFilter(request, response);
//
//            return;
//        }
//
//
//
//        String authHeader =
//                req.getHeader("Authorization");
//
//
//
//        if (
//                authHeader == null
//                ||
//                !authHeader.startsWith("Bearer ")
//        ) {
//
//            res.sendError(
//                    HttpServletResponse.SC_UNAUTHORIZED,
//                    "Unauthorized"
//            );
//
//            return;
//        }
//
//
//
//        chain.doFilter(request, response);
//    }
//}


package com.example.Inventory_mgmt.security;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;

import com.example.Inventory_mgmt.service.JwtService;
import io.jsonwebtoken.Claims;

@Component
public class JwtFilter implements Filter {

    @Autowired
    private JwtService jwtService;

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        String path = req.getRequestURI();

        // ALLOW OPTIONS
        if (req.getMethod().equals("OPTIONS")) {
            chain.doFilter(request, response);
            return;
        }

        // PUBLIC APIs
        if (path.contains("/api/auth/login") || path.contains("/api/auth/register")) {
            chain.doFilter(request, response);
            return;
        }

        String authHeader = req.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            res.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Unauthorized");
            return;
        }

        // ✅ Extract and validate token
        try {
            String token = authHeader.substring(7); // strip "Bearer "
            Claims claims = jwtService.extractClaims(token);

            String email = claims.getSubject();
            String role = claims.get("role", String.class);

            // ✅ Set authentication in SecurityContext
            UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(
                    email,
                    null,
                    List.of(new SimpleGrantedAuthority("ROLE_" + role))
                );

            SecurityContextHolder.getContext().setAuthentication(authentication);

        } catch (Exception e) {
            res.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid or expired token");
            return;
        }

        chain.doFilter(request, response);
    }
}