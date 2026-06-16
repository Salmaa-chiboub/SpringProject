package com.project.enrollment_service.dto;

public class AuthRequest {
    private String cnie;
    private String password;
    
    public AuthRequest() {}
    
    public String getCnie() { return cnie; }
    public void setCnie(String cnie) { this.cnie = cnie; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}