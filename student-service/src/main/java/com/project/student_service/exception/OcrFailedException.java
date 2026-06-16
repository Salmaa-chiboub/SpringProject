package com.project.student_service.exception;


public class OcrFailedException extends RuntimeException {
    
    public OcrFailedException(String message) {
        super(message);
    }
    
    public OcrFailedException(String message, Throwable cause) {
        super(message, cause);
    }
}