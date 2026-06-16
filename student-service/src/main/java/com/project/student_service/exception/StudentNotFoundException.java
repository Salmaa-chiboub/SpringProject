package com.project.student_service.exception;

public class StudentNotFoundException extends RuntimeException {
    public StudentNotFoundException(String cnie) {
        super("Étudiant non trouvé avec le CNIE: " + cnie);
    }
    public StudentNotFoundException(Long id) {
        super("Étudiant non trouvé avec l'ID: " + id);
    }
}
