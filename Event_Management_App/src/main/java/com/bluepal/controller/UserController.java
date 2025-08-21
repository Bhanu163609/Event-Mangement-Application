package com.bluepal.controller;

import com.bluepal.dto.LoginRequest;
import org.springframework.security.core.Authentication;
import com.bluepal.dto.LoginResponse;
import com.bluepal.dto.RegisterRequest;
import com.bluepal.model.User;
import com.bluepal.security.JwtUtil;
import com.bluepal.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public UserController(UserService userService,
                          AuthenticationManager authenticationManager,
                          JwtUtil jwtUtil) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    // Register (public)
    @PostMapping("/register")
    public ResponseEntity<User> registerUser(@RequestBody RegisterRequest request) {
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole(request.getRole() == null ? "USER" : request.getRole());

        User savedUser = userService.registerUser(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }

    // Login (public)
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
        } catch (AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new LoginResponse(null, null, null, "Invalid credentials"));
        }

        User dbUser = userService.getUserByEmail(request.getEmail());
        String token = jwtUtil.generateToken(dbUser.getEmail(), dbUser.getRole());

        // ✅ return name + role too
        return ResponseEntity.ok(
                new LoginResponse(token, dbUser.getName(), dbUser.getRole(), "Login successful")
        );
    }


    // Get all users (Admin only)
 // Get all users (Admin only)
//    @PreAuthorize("hasAuthority('ADMIN')")
//    @GetMapping
//    public ResponseEntity<List<User>> getAllUsers() {
//        return ResponseEntity.ok(userService.getAllUsers());
//    }
    
 // Admin: Get all users
    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }


    
//    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
//    @GetMapping("/a")
//    public ResponseEntity<List<User>> getAllUsers() {
//        return ResponseEntity.ok(userService.getAllUsers());
//    }
    
// // Admin: Get all users (safe, no password leak)
//    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
//    @GetMapping("/a")
//    public ResponseEntity<List<LoginResponse>> getAllUsers() {
//    List<LoginResponse> dtos = userService.getAllUsers().stream()
//    .map(u -> new LoginResponse(u.getId(), u.getName(), u.getEmail(), u.getRole()))
//    .toList();
//    return ResponseEntity.ok(dtos);
//    }


    // Get user by email (User can get self, Admin can get anyone)
    @PreAuthorize("hasRole('ADMIN') or #email == authentication.name")
    @GetMapping("/{email}")
    public ResponseEntity<?> getUserByEmail(@PathVariable String email) {
        User user = userService.getUserByEmail(email);
        System.out.println("aaaaaaaaaaa"+ user);
        if (user == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
        return ResponseEntity.ok(user);
    }

    // Delete user by email (User can delete self, Admin can delete anyone)
    @PreAuthorize("hasRole('ADMIN') or #email == authentication.name")
    @DeleteMapping("/{email}")
    public ResponseEntity<?> deleteUserByEmail(@PathVariable String email, Authentication auth) {
        User user = userService.getUserByEmail(email);
        if (user == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");

        // Optional safety: prevent Admin from deleting self accidentally
        if (auth.getName().equals(email) && auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Admin cannot delete own account here");
        }

        userService.deleteUserByEmail(email);
        return ResponseEntity.ok("User deleted successfully");
    }

    // User deletes own account (alternative endpoint)
    @DeleteMapping("/me")
    public ResponseEntity<?> deleteMyAccount(Authentication auth) {
        String email = auth.getName();
        User user = userService.getUserByEmail(email);
        if (user == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");

        userService.deleteUserByEmail(email);
        return ResponseEntity.ok("Your account has been deleted");
    }
    
 // Get current logged-in user (for self profile)
    @GetMapping("/me")
    public ResponseEntity<?> getMyProfile(Authentication auth) {
        String email = auth.getName(); // Comes from JWT subject
        User user = userService.getUserByEmail(email);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
        }
        return ResponseEntity.ok(user);
    }

//    @GetMapping("/me")
//    public ResponseEntity<?> getMyProfile(Authentication auth) {
//    String email = auth.getName(); // Comes from JWT subject
//    User user = userService.getUserByEmail(email);
//    if (user == null) {
//    return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
//    }
//    LoginResponse dto = new LoginResponse(
//    user.getId(),
//    user.getName(),
//    user.getEmail(),
//    user.getRole()
//    );
//    return ResponseEntity.ok(dto);
//    }


}
