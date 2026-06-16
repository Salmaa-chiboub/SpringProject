package com.project.enrollment_service.dto;

public class AuthResponse {
    private String token;
    private Long id;
    private String cnie;
    private String firstName;
    private String lastName;
    private String email;
    
    public AuthResponse() {}
    
    // Getters et Setters
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getCnie() { return cnie; }
    public void setCnie(String cnie) { this.cnie = cnie; }
    
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}