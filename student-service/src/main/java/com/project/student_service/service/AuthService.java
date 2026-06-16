package com.project.student_service.service;

import com.project.student_service.dto.LoginRequest;
import com.project.student_service.dto.LoginResponse;
import com.project.student_service.dto.RegisterRequest;
import com.project.student_service.entity.Student;
import com.project.student_service.exception.*;
import com.project.student_service.repository.StudentRepository;
import com.project.student_service.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuthService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private StudentService studentService;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    /**
     * Inscription d'un nouvel étudiant (sans OCR)
     */
    public LoginResponse register(RegisterRequest request) {
        
        // 1. Vérifier si le CNIE existe déjà
        if (studentService.existsByCnie(request.getCnie())) {
            throw new StudentAlreadyExistsException(request.getCnie());
        }
        
        // 2. Vérifier si l'email existe déjà
        if (studentService.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Un étudiant avec l'email '" + request.getEmail() + "' existe déjà.");
        }
        
        // 3. Vérifier que le mot de passe est valide
        if (request.getPassword() == null || request.getPassword().length() < 6) {
            throw new IllegalArgumentException("Le mot de passe doit contenir au moins 6 caractères");
        }
        
        // 4. Créer l'étudiant (sans OCR ni carte d'identité)
        Student student = new Student();
        student.setCnie(request.getCnie());
        student.setFirstName(request.getFirstName());
        student.setLastName(request.getLastName());
        student.setEmail(request.getEmail());
        student.setPassword(passwordEncoder.encode(request.getPassword()));
        student.setVerified(true);
        student.setVerificationDate(LocalDateTime.now());
        
        Student saved;
        try {
            saved = studentService.save(student);
        } catch (Exception e) {
            throw new RuntimeException("Erreur lors de la création du compte: " + e.getMessage());
        }
        
        // 5. Générer le token JWT
        String token = jwtUtil.generateToken(saved.getId(), saved.getCnie(), saved.getEmail());
        
        // 6. Retourner la réponse
        return new LoginResponse(
            token,
            saved.getId(),
            saved.getCnie(),
            saved.getFirstName(),
            saved.getLastName(),
            saved.getEmail()
        );
    }

    /**
     * Connexion d'un étudiant existant
     */
    public LoginResponse login(LoginRequest request) {
        
        // 1. Vérifier que le CNIE est fourni
        if (request.getCnie() == null || request.getCnie().isEmpty()) {
            throw new IllegalArgumentException("Le CNIE est obligatoire");
        }
        
        // 2. Vérifier que le mot de passe est fourni
        if (request.getPassword() == null || request.getPassword().isEmpty()) {
            throw new IllegalArgumentException("Le mot de passe est obligatoire");
        }
        
        // 3. Trouver l'étudiant par CNIE
        Student student = studentRepository.findByCnie(request.getCnie());
        if (student == null) {
            throw new InvalidCredentialsException();
        }
        
        // 4. Vérifier le mot de passe
        if (!passwordEncoder.matches(request.getPassword(), student.getPassword())) {
            throw new InvalidCredentialsException();
        }
        
        // 5. Générer le token JWT
        String token = jwtUtil.generateToken(student.getId(), student.getCnie(), student.getEmail());
        
        // 6. Retourner la réponse
        return new LoginResponse(
            token,
            student.getId(),
            student.getCnie(),
            student.getFirstName(),
            student.getLastName(),
            student.getEmail()
        );
    }

    /**
     * Vérifier un token et retourner l'étudiant
     */
    public Student verifyToken(String token) {
        
        // 1. Vérifier que le token est fourni
        if (token == null || token.isEmpty()) {
            throw new InvalidTokenException("Token manquant");
        }
        
        // 2. Extraire l'ID du token
        Long studentId = jwtUtil.getStudentIdFromToken(token);
        if (studentId == null) {
            throw new InvalidTokenException();
        }
        
        // 3. Récupérer l'étudiant
        Student student;
        try {
            student = studentService.findById(studentId);
        } catch (StudentNotFoundException e) {
            throw new InvalidTokenException("L'étudiant associé à ce token n'existe plus");
        }
        
        // 4. Retourner l'étudiant
        return student;
    }
}