package com.project.student_service.exception;

public class MismatchException extends RuntimeException {
    
    private String fieldName;
    private String expectedValue;
    private String extractedValue;
    
    public MismatchException(String fieldName, String expectedValue, String extractedValue) {
        super(String.format("La valeur du champ '%s' ne correspond pas. Attendu: '%s', Extrait: '%s'", 
              fieldName, expectedValue, extractedValue));
        this.fieldName = fieldName;
        this.expectedValue = expectedValue;
        this.extractedValue = extractedValue;
    }
    
    // Getters pour des détails supplémentaires (optionnel)
    public String getFieldName() { return fieldName; }
    public String getExpectedValue() { return expectedValue; }
    public String getExtractedValue() { return extractedValue; }
}
