package com.project.enrollment_service.dto;

import java.time.LocalDateTime;

public class EnrollmentResponseDTO {
    private Long enrollmentId;
    private Long courseId;
    private LocalDateTime enrollmentDate;
    private boolean deletable;
    
    // Constructeurs
    public EnrollmentResponseDTO() {}
    
    public EnrollmentResponseDTO(Long enrollmentId, Long courseId, 
                                  LocalDateTime enrollmentDate, boolean deletable) {
        this.enrollmentId = enrollmentId;
        this.courseId = courseId;
        this.enrollmentDate = enrollmentDate;
        this.deletable = deletable;
    }
    
    // Getters et Setters
    public Long getEnrollmentId() { return enrollmentId; }
    public void setEnrollmentId(Long enrollmentId) { this.enrollmentId = enrollmentId; }
    
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    
    public LocalDateTime getEnrollmentDate() { return enrollmentDate; }
    public void setEnrollmentDate(LocalDateTime enrollmentDate) { this.enrollmentDate = enrollmentDate; }
    
    public boolean isDeletable() { return deletable; }
    public void setDeletable(boolean deletable) { this.deletable = deletable; }
}