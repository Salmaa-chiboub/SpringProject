package com.project.student_service.dto;

public class LoginRequest {
    private String cnie;
    private String password;
    
    public LoginRequest() {}
    
    public String getCnie() { return cnie; }
    public void setCnie(String cnie) { this.cnie = cnie; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}