package com.project.enrollment_service.repository;

import com.project.enrollment_service.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    
    // Calculer toutes les inscriptions d'un cours
    long countByCourseId(Long courseId);
    
    // Trouver toutes les inscriptions d'un étudiant
    List<Enrollment> findByStudentId(Long studentId);
    
    // Vérifier si un étudiant est déjà inscrit à un cours
    boolean existsByStudentIdAndCourseId(Long studentId, Long courseId);
}