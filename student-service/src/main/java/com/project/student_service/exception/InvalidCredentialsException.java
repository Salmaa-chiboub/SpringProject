package com.project.student_service.exception;

public class InvalidCredentialsException extends RuntimeException {
    
    public InvalidCredentialsException() {
        super("CNIE ou mot de passe incorrect");
    }
    
    public InvalidCredentialsException(String message) {
        super(message);
    }
}