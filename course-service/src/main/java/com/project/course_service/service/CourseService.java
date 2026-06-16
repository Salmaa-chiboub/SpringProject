package com.project.course_service.service;

import com.project.course_service.dto.CourseRequest;
import com.project.course_service.dto.CourseResponse;
import com.project.course_service.entity.Course;
import com.project.course_service.exception.CourseNotFoundException;
import com.project.course_service.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Value("${course.image.storage.path:./uploads/course-images/}")
    private String imageStoragePath;

    @Value("${course.image.base-url:http://localhost:8082/api/courses/images/}")
    private String imageBaseUrl;

    /**
     * Récupérer tous les cours
     */
    public List<CourseResponse> getAllCourses() {
        return courseRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }


    /**
     * Récupérer un cours par son ID
     */
    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException(id));
    }

    /**
     * Créer un nouveau cours avec image
     */
    public CourseResponse createCourse(CourseRequest request) {
        // Sauvegarder l'image
        String imagePath = saveImage(request.getImage());
        String imageUrl = imageBaseUrl + new File(imagePath).getName();
        
        // Créer le cours
        Course course = new Course();
        course.setTitle(request.getTitle());
        course.setDescription(request.getDescription());
        course.setCredits(request.getCredits());
        course.setImagePath(imagePath);
        course.setImageUrl(imageUrl);
        course.setCreatedAt(LocalDateTime.now());
        
        Course saved = courseRepository.save(course);
        return toResponse(saved);
    }

    /**
     * Mettre à jour un cours
     */
    public CourseResponse updateCourse(Long id, CourseRequest request) {
        Course existing = courseRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException(id));
        
        existing.setTitle(request.getTitle());
        existing.setDescription(request.getDescription());
        existing.setCredits(request.getCredits());
        existing.setUpdatedAt(LocalDateTime.now());
        
        // Si nouvelle image
        if (request.getImage() != null && !request.getImage().isEmpty()) {
            String imagePath = saveImage(request.getImage());
            existing.setImagePath(imagePath);
            existing.setImageUrl(imageBaseUrl + new File(imagePath).getName());
        }
        
        Course updated = courseRepository.save(existing);
        return toResponse(updated);
    }

    /**
     * Supprimer un cours
     */
    public void deleteCourse(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException(id));
        courseRepository.delete(course);
    }

    /**
     * Rechercher des cours par mot-clé
     */
    public List<CourseResponse> searchCourses(String keyword) {
        return courseRepository.findByTitleContainingIgnoreCase(keyword).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Sauvegarder l'image du cours
     */
     private String saveImage(MultipartFile file) {
        try {
            // Utiliser le chemin absolu à la racine du projet
            String projectPath = System.getProperty("user.dir");
            String fullUploadPath = projectPath + File.separator + "uploads" + File.separator + "course-images" + File.separator;
            
            File directory = new File(fullUploadPath);
            if (!directory.exists()) {
                directory.mkdirs();
                System.out.println("✅ Dossier créé: " + fullUploadPath);
            }
            
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename().replace(" ", "_");
            String absolutePath = fullUploadPath + fileName;
            
            File destFile = new File(absolutePath);
            file.transferTo(destFile);
            
            System.out.println("✅ Image sauvegardée: " + absolutePath);
            
            return absolutePath;
            
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Impossible de sauvegarder l'image: " + e.getMessage());
        }
    }

    /**
     * Convertir Entity en Response DTO
     */
    private CourseResponse toResponse(Course course) {
        return new CourseResponse(
            course.getId(),
            course.getTitle(),
            course.getDescription(),
            course.getCredits(),
            course.getImageUrl(),
            course.getCreatedAt()
        );
    }
}