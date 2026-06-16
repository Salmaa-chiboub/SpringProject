package com.project.student_service.dto;

public class LoginResponse {
    private String token;
    private String cnie;
    private String firstName;
    private String lastName;
    private String email;
    private Long id;
    
    public LoginResponse() {}
    
    public LoginResponse(String token, Long id, String cnie, String firstName, String lastName, String email) {
        this.token = token;
        this.id = id;
        this.cnie = cnie;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
    }
    
    // Getters
    public String getToken() { return token; }
    public Long getId() { return id; }
    public String getCnie() { return cnie; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getEmail() { return email; }
}