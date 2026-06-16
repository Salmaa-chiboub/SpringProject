package com.project.student_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.project.student_service.entity.*;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    public Student findByCnie(String cnie);
    public Student findByEmail(String email);
    public boolean existsByCnie(String cnie);
    boolean existsByEmail(String email);
  
}
