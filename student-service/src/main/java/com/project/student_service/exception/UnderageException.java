package com.project.student_service.exception;

import java.time.LocalDate;


public class UnderageException extends RuntimeException {
    
    private LocalDate birthDate;
    private int age;
    
    public UnderageException(LocalDate birthDate) {
        super("L'étudiant est mineur. Âge requis: 18 ans ou plus.");
        this.birthDate = birthDate;
    }
    
    public UnderageException(LocalDate birthDate, int age) {
        super(String.format("L'étudiant a %d ans. Âge minimum requis: 18 ans.", age));
        this.birthDate = birthDate;
        this.age = age;
    }
    
    public LocalDate getBirthDate() { return birthDate; }
    public int getAge() { return age; }
}