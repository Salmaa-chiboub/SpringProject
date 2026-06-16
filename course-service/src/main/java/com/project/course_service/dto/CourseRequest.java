package com.project.course_service.dto;

import org.springframework.web.multipart.MultipartFile;

public class CourseRequest {
    private String title;
    private String description;
    private int credits;
    private MultipartFile image;  
    
    // Constructeurs
    public CourseRequest() {}
    
    // Getters et Setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public int getCredits() { return credits; }
    public void setCredits(int credits) { this.credits = credits; }
    
    public MultipartFile getImage() { return image; }
    public void setImage(MultipartFile image) { this.image = image; }
}