package com.project.student_service.dto;

public class RegisterRequest {
    private String cnie;
    private String firstName;
    private String lastName;
    private String email;
    private String password;
    
    // Constructeurs
    public RegisterRequest() {}
    
    public RegisterRequest(String cnie, String firstName, String lastName, String email, String password) {
        this.cnie = cnie;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.password = password;
    }
    
    // Getters et Setters
    public String getCnie() { return cnie; }
    public void setCnie(String cnie) { this.cnie = cnie; }
    
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}