package com.project.enrollment_service.controller;

import com.project.enrollment_service.dto.EnrollmentResponseDTO;
import com.project.enrollment_service.service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.project.enrollment_service.dto.EnrollmentRequest;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    @Autowired
    private EnrollmentService enrollmentService;

    // ==================== ENDPOINTS PROTÉGÉS (nécessitent token JWT) ====================

    /**
     * Inscrire un étudiant à un cours (après authentification)
     * POST /api/enrollments
     * Header: Authorization: Bearer {token}
     * Body: { "courseId": 1 }
     */
    @PostMapping
    public ResponseEntity<EnrollmentResponseDTO> enrollStudent(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody EnrollmentRequest request) {
        
        // Vérifier la présence du token
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        String token = authHeader.substring(7);
        
        EnrollmentResponseDTO response = enrollmentService.enrollStudent(token, request.getCourseId());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Récupérer les inscriptions de l'étudiant connecté (Dashboard)
     * GET /api/enrollments/me
     * Header: Authorization: Bearer {token}
     */
    @GetMapping("/me")
    public ResponseEntity<List<EnrollmentResponseDTO>> getMyEnrollments(
            @RequestHeader("Authorization") String authHeader) {
        
        // Vérifier la présence du token
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        String token = authHeader.substring(7);
        
        List<EnrollmentResponseDTO> enrollments = enrollmentService.getStudentEnrollments(token);
        return ResponseEntity.ok(enrollments);
    }

    /**
     * Annuler une inscription
     * DELETE /api/enrollments/{id}
     * Header: Authorization: Bearer {token}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelEnrollment(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authHeader) {
        
        // Vérifier la présence du token
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        String token = authHeader.substring(7);
        
        enrollmentService.cancelEnrollment(id, token);
        return ResponseEntity.noContent().build();
    }

    // ==================== ENDPOINTS PUBLICS (sans authentification) ====================

    /**
     * Vérifier les places disponibles pour un cours
     * GET /api/enrollments/course/{courseId}/slots
     */
    @GetMapping("/course/{courseId}/slots")
    public ResponseEntity<Integer> getAvailableSlots(@PathVariable Long courseId) {
        int availableSlots = enrollmentService.getAvailableSlotsForCourse(courseId);
        return ResponseEntity.ok(availableSlots);
    }

    /**
     * Vérifier si un étudiant est inscrit à un cours
     * GET /api/enrollments/check?studentId={studentId}&courseId={courseId}
     */
    @GetMapping("/check")
    public ResponseEntity<Boolean> isStudentEnrolled(
            @RequestParam Long studentId,
            @RequestParam Long courseId) {
        boolean isEnrolled = enrollmentService.isStudentEnrolled(studentId, courseId);
        return ResponseEntity.ok(isEnrolled);
    }

    /**
     * Compter le nombre d'inscriptions pour un cours
     * GET /api/enrollments/course/{courseId}/count
     */
    @GetMapping("/course/{courseId}/count")
    public ResponseEntity<Long> countEnrollmentsByCourse(@PathVariable Long courseId) {
        long count = enrollmentService.countEnrollmentsByCourse(courseId);
        return ResponseEntity.ok(count);
    }
}