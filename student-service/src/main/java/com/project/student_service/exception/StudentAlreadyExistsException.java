package com.project.student_service.exception;


public class StudentAlreadyExistsException extends RuntimeException {
    
    public StudentAlreadyExistsException(String cnie) {
        super("Un étudiant avec le CNIE '" + cnie + "' existe déjà.");
    }
    
    public StudentAlreadyExistsException(String cnie, String message) {
        super(message);
    }
}
