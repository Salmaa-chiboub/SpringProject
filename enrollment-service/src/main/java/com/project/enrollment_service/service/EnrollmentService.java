package com.project.enrollment_service.service;

import com.project.enrollment_service.client.CourseClient;
import com.project.enrollment_service.client.StudentClient;
import com.project.enrollment_service.dto.*;
import com.project.enrollment_service.entity.Enrollment;
import com.project.enrollment_service.exception.EnrollmentException;
import com.project.enrollment_service.repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EnrollmentService {

    private static final int MAX_STUDENTS_PER_COURSE = 3;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private StudentClient studentClient;

    @Autowired
    private CourseClient courseClient;

    /**
     * Inscrire un étudiant à un cours (après authentification)
     * @param token JWT token de l'étudiant connecté
     * @param courseId ID du cours
     */
    public EnrollmentResponseDTO enrollStudent(String token, Long courseId) {
        
        // 1. Vérifier le token et récupérer l'étudiant connecté
        StudentDTO student = studentClient.verifyToken(token);
        if (student == null) {
            throw new EnrollmentException("Token invalide ou expiré. Veuillez vous reconnecter.");
        }
        System.out.println("✅ Étudiant authentifié: " + student.getCnie() + " - " + student.getFirstName() + " " + student.getLastName());
        
        // 2. Vérifier que le cours existe
        CourseDTO course = courseClient.getCourseById(courseId);
        if (course == null) {
            throw new EnrollmentException("Cours non trouvé avec l'ID: " + courseId);
        }
        System.out.println("✅ Cours trouvé: " + course.getTitle());
        
        // 3. Vérifier que l'étudiant n'est pas déjà inscrit
        if (enrollmentRepository.existsByStudentIdAndCourseId(student.getId(), courseId)) {
            throw new EnrollmentException("Vous êtes déjà inscrit à ce cours: " + course.getTitle());
        }

        // 4. Vérifier la limite de 3 étudiants par cours
        long currentEnrollments = enrollmentRepository.countByCourseId(courseId);
        if (currentEnrollments >= MAX_STUDENTS_PER_COURSE) {
            throw new EnrollmentException(
                "Ce cours a atteint la limite de " + MAX_STUDENTS_PER_COURSE + " étudiants. " +
                "Inscription impossible."
            );
        }
        System.out.println("✅ Places disponibles: " + (MAX_STUDENTS_PER_COURSE - currentEnrollments));
        
        
        
        // 5. Créer et sauvegarder l'inscription
        Enrollment enrollment = new Enrollment();
        enrollment.setStudentId(student.getId());
        enrollment.setCourseId(courseId);
        enrollment.setEnrollmentDate(LocalDateTime.now());
        
        Enrollment saved = enrollmentRepository.save(enrollment);
        System.out.println("✅ Inscription sauvegardée avec ID: " + saved.getId());
        
        // 6. Retourner la réponse
        EnrollmentResponseDTO response = new EnrollmentResponseDTO();
        response.setEnrollmentId(saved.getId());
        response.setCourseId(courseId);
        response.setEnrollmentDate(saved.getEnrollmentDate());
        response.setDeletable(true);  // Une nouvelle inscription est toujours deletable
        
        return response;
    }

    /**
     * Récupérer toutes les inscriptions de l'étudiant connecté (Dashboard)
     * @param token JWT token de l'étudiant connecté
     */
    public List<EnrollmentResponseDTO> getStudentEnrollments(String token) {
        
        // 1. Vérifier le token et récupérer l'étudiant connecté
        StudentDTO student = studentClient.verifyToken(token);
        if (student == null) {
            throw new EnrollmentException("Token invalide ou expiré. Veuillez vous reconnecter.");
        }
        System.out.println("✅ Récupération des inscriptions pour: " + student.getCnie());
        
        // 2. Récupérer toutes ses inscriptions
        List<Enrollment> enrollments = enrollmentRepository.findByStudentId(student.getId());
        
        if (enrollments.isEmpty()) {
            return List.of(); // Retourne une liste vide
        }
        
        // 3. Convertir en DTO avec les infos du cours et calcul deletable
        return enrollments.stream()
                .map(enrollment -> {
                    // Calculer si l'inscription est supprimable (< 24h)
                    long hoursSinceEnrollment = ChronoUnit.HOURS.between(
                        enrollment.getEnrollmentDate(), 
                        LocalDateTime.now()
                    );
                    boolean deletable = hoursSinceEnrollment < 24;
                    
                    // Construire la réponse
                    EnrollmentResponseDTO response = new EnrollmentResponseDTO();
                    response.setEnrollmentId(enrollment.getId());
                    response.setCourseId(enrollment.getCourseId());
                    response.setEnrollmentDate(enrollment.getEnrollmentDate());
                    response.setDeletable(deletable);
                    
                    return response;
                })
                .collect(Collectors.toList());
    }

    /**
     * Annuler une inscription (règle des 24h)
     * @param enrollmentId ID de l'inscription
     * @param token JWT token de l'étudiant connecté
     */
    public void cancelEnrollment(Long enrollmentId, String token) {
        
        // 1. Vérifier le token et récupérer l'étudiant connecté
        StudentDTO student = studentClient.verifyToken(token);
        if (student == null) {
            throw new EnrollmentException("Token invalide ou expiré. Veuillez vous reconnecter.");
        }
        
        // 2. Récupérer l'inscription
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new EnrollmentException("Inscription non trouvée avec l'ID: " + enrollmentId));
        
        // 3. Vérifier que l'inscription appartient bien à cet étudiant
        if (!enrollment.getStudentId().equals(student.getId())) {
            throw new EnrollmentException("Cette inscription ne vous appartient pas. Vous ne pouvez pas l'annuler.");
        }
        
        // 4. Vérifier la règle des 24h
        long hoursSinceEnrollment = ChronoUnit.HOURS.between(
            enrollment.getEnrollmentDate(),
            LocalDateTime.now()
        );
        
        if (hoursSinceEnrollment >= 24) {
            throw new EnrollmentException(
                "Impossible d'annuler cette inscription. " +
                "Plus de 24 heures se sont écoulées depuis l'inscription ("
                + hoursSinceEnrollment + "h)."
            );
        }
        
        // 5. Récupérer le nom du cours pour le message (optionnel)
        CourseDTO course = courseClient.getCourseById(enrollment.getCourseId());
        String courseName = course != null ? course.getTitle() : "le cours";
        
        // 6. Supprimer l'inscription
        enrollmentRepository.delete(enrollment);
        System.out.println("✅ Inscription annulée pour " + student.getCnie() + " - Cours: " + courseName);
    }

    // ==================== MÉTHODES PUBLIQUES (sans authentification) ====================

    /**
     * Vérifier les places disponibles pour un cours
     */
    public int getAvailableSlotsForCourse(Long courseId) {
        long currentEnrollments = enrollmentRepository.countByCourseId(courseId);
        return (int) Math.max(0, MAX_STUDENTS_PER_COURSE - currentEnrollments);
    }

    /**
     * Vérifier si un étudiant est inscrit à un cours
     */
    public boolean isStudentEnrolled(Long studentId, Long courseId) {
        return enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId);
    }

    /**
     * Compter le nombre d'inscriptions pour un cours
     */
    public long countEnrollmentsByCourse(Long courseId) {
        return enrollmentRepository.countByCourseId(courseId);
    }
}