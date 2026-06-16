package com.project.student_service.dto;


public class VerificationResult {
    private boolean cnieMatched;
    private boolean nameMatched;
    private boolean firstNameMatched;
    private boolean ageVerified;
    private String documentPath;
    
    // Constructeurs
    public VerificationResult() {}
    
    // Getters et Setters
    public boolean isCnieMatched() { return cnieMatched; }
    public void setCnieMatched(boolean cnieMatched) { this.cnieMatched = cnieMatched; }
    
    public boolean isNameMatched() { return nameMatched; }
    public void setNameMatched(boolean nameMatched) { this.nameMatched = nameMatched; }
    
    public boolean isFirstNameMatched() { return firstNameMatched; }
    public void setFirstNameMatched(boolean firstNameMatched) { this.firstNameMatched = firstNameMatched; }
    
    public boolean isAgeVerified() { return ageVerified; }
    public void setAgeVerified(boolean ageVerified) { this.ageVerified = ageVerified; }
    
    public String getDocumentPath() { return documentPath; }
    public void setDocumentPath(String documentPath) { this.documentPath = documentPath; }
}