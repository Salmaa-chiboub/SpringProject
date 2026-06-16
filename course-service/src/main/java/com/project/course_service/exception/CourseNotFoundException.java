package com.project.course_service.exception;

public class CourseNotFoundException extends RuntimeException {
    public CourseNotFoundException(Long id) {
        super("Cours non trouvé avec l'ID: " + id);
    }
}
