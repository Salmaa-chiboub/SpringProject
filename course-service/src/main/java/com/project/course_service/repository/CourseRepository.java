package com.project.course_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.project.course_service.entity.*;
import java.util.List;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
     // Rechercher les cours contenant un mot dans le titre
    List<Course> findByTitleContainingIgnoreCase(String keyword);
    
    // Compter le nombre de cours
    long count();
}
