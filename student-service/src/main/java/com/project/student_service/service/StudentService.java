package com.project.student_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.project.student_service.repository.StudentRepository;
import com.project.student_service.entity.*;
import com.project.student_service.exception.StudentNotFoundException;

@Service
public class StudentService {
    private final StudentRepository studentRepository;
    
    @Autowired
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student findByCnie(String cnie) {
        Student student = studentRepository.findByCnie(cnie);
        if (student == null) {
            throw new StudentNotFoundException(cnie);
        }
        return student;
    }

    public Student save(Student student) {
        return studentRepository.save(student);
    }

    public Student findById(Long id) {
        return studentRepository.findById(id)
            .orElseThrow(() -> new StudentNotFoundException(id));
    }

    public boolean existsByEmail(String email) {
        return studentRepository.existsByEmail(email);
    }

    public boolean existsByCnie(String cnie) {
        return studentRepository.existsByCnie(cnie);
    }
}