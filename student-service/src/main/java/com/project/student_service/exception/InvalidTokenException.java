package com.project.student_service.exception;

public class InvalidTokenException extends RuntimeException {
    
    public InvalidTokenException() {
        super("Token invalide ou expiré");
    }
    
    public InvalidTokenException(String message) {
        super(message);
    }
}