package com.project.student_service.controller;

import com.project.student_service.dto.*;
import com.project.student_service.entity.Student;
import com.project.student_service.service.AuthService;
import com.project.student_service.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentService studentService;
    
    @Autowired
    private AuthService authService;

    // ==================== ENDPOINTS AUTH (DOIVENT ÊTRE AVANT {id}) ====================

    /**
     * Inscription d'un nouvel étudiant (sans carte d'identité)
     * POST /api/students/register
     * Content-Type: application/json
     */
    @PostMapping("/register")
    public ResponseEntity<LoginResponse> register(@RequestBody RegisterRequest request) {
        LoginResponse response = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Connexion d'un étudiant existant
     * POST /api/students/login
     */
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        LoginResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    /**
     * Vérifier la validité d'un token
     * GET /api/students/verify
     */
    @GetMapping("/verify")
    public ResponseEntity<?> verifyToken(@RequestHeader("Authorization") String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            Student student = authService.verifyToken(token);
            StudentResponse response = convertToResponse(student);
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Token invalide");
    }

    /**
     * Récupérer l'étudiant connecté
     * GET /api/students/me
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@RequestHeader("Authorization") String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            var student = authService.verifyToken(token);
            
            java.util.Map<String, Object> response = new java.util.HashMap<>();
            response.put("id", student.getId());
            response.put("cnie", student.getCnie());
            response.put("firstName", student.getFirstName());
            response.put("lastName", student.getLastName());
            response.put("email", student.getEmail());
            response.put("verified", student.isVerified());
            
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Non authentifié");
    }

    // ==================== ENDPOINTS AVEC PARAMÈTRES {id} (DOIVENT ÊTRE APRÈS) ====================

    /**
     * Récupérer un étudiant par son CNIE
     * GET /api/students/by-cnie/{cnie}
     */
    @GetMapping("/by-cnie/{cnie}")
    public ResponseEntity<StudentResponse> getStudentByCnie(@PathVariable String cnie) {
        Student student = studentService.findByCnie(cnie);
        StudentResponse response = convertToResponse(student);
        return ResponseEntity.ok(response);
    }

    /**
     * Récupérer un étudiant par son ID
     * GET /api/students/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<StudentResponse> getStudentById(@PathVariable Long id) {
        Student student = studentService.findById(id);
        StudentResponse response = convertToResponse(student);
        return ResponseEntity.ok(response);
    }

    /**
     * Vérifier si un étudiant existe
     * GET /api/students/exists/{cnie}
     */
    @GetMapping("/exists/{cnie}")
    public ResponseEntity<Boolean> existsByCnie(@PathVariable String cnie) {
        return ResponseEntity.ok(studentService.existsByCnie(cnie));
    }

    /**
     * Créer un étudiant (pour Enrollment Service)
     * POST /api/students
     */
    @PostMapping
    public ResponseEntity<StudentResponse> createStudent(@RequestBody Student student) {       
        Student saved = studentService.save(student);
        StudentResponse response = convertToResponse(saved);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    /**
     * Convertir une entité Student en StudentResponse (sans password)
     */
    private StudentResponse convertToResponse(Student student) {
        return new StudentResponse(
            student.getId(),
            student.getCnie(),
            student.getFirstName(),
            student.getLastName(),
            student.getEmail(),
            student.isVerified(),
            student.getVerificationDate()
        );
    
    }
}