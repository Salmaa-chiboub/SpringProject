package com.project.student_service.dto;

import java.time.LocalDateTime;

public class StudentResponse {
    private Long id;
    private String cnie;
    private String firstName;
    private String lastName;
    private String email;
    private boolean verified;
    private LocalDateTime verificationDate;
    
    // Constructeurs
    public StudentResponse() {}
    
    public StudentResponse(Long id, String cnie, String firstName, String lastName, 
                          String email, boolean verified, LocalDateTime verificationDate) {
        this.id = id;
        this.cnie = cnie;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.verified = verified;
        this.verificationDate = verificationDate;
    }
    
    // Getters et Setters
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
    
    public boolean isVerified() { return verified; }
    public void setVerified(boolean verified) { this.verified = verified; }
    
    public LocalDateTime getVerificationDate() { return verificationDate; }
    public void setVerificationDate(LocalDateTime verificationDate) { this.verificationDate = verificationDate; }
}