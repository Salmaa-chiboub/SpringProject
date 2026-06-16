package com.project.enrollment_service.client;

import com.project.enrollment_service.dto.AuthRequest;
import com.project.enrollment_service.dto.AuthResponse;
import com.project.enrollment_service.dto.StudentDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
public class StudentClient {

    @Autowired
    @LoadBalanced
    private WebClient.Builder webClient;

    // ==================== AUTHENTIFICATION ====================

    /**
     * Inscription d'un nouvel étudiant (sans carte d'identité)
     */
    public AuthResponse register(String cnie, String firstName, String lastName, 
                                  String email, String password) {
        try {
            return webClient.build()
                    .post()
                    .uri("lb://STUDENT-SERVICE/api/students/register")
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(buildRegisterBody(cnie, firstName, lastName, email, password))
                    .retrieve()
                    .bodyToMono(AuthResponse.class)
                    .block();
        } catch (Exception e) {
            System.err.println("Erreur lors de l'inscription: " + e.getMessage());
            return null;
        }
    }

    /**
     * Connexion d'un étudiant existant
     */
    public AuthResponse login(String cnie, String password) {
        try {
            AuthRequest request = new AuthRequest();
            request.setCnie(cnie);
            request.setPassword(password);

            return webClient.build()
                    .post()
                    .uri("lb://STUDENT-SERVICE/api/students/login")
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(request)
                    .retrieve()
                    .bodyToMono(AuthResponse.class)
                    .block();
        } catch (Exception e) {
            System.err.println("Erreur lors de la connexion: " + e.getMessage());
            return null;
        }
    }

    /**
     * Vérifier un token JWT
     */
    public StudentDTO verifyToken(String token) {
        try {
            return webClient.build()
                    .get()
                    .uri("lb://STUDENT-SERVICE/api/students/verify")
                    .header("Authorization", "Bearer " + token)
                    .retrieve()
                    .bodyToMono(StudentDTO.class)
                    .block();
        } catch (Exception e) {
            System.err.println("Erreur lors de la vérification du token: " + e.getMessage());
            return null;
        }
    }

    /**
     * Récupérer l'étudiant connecté
     */
    public StudentDTO getCurrentUser(String token) {
        try {
            return webClient.build()
                    .get()
                    .uri("lb://STUDENT-SERVICE/api/students/me")
                    .header("Authorization", "Bearer " + token)
                    .retrieve()
                    .bodyToMono(StudentDTO.class)
                    .block();
        } catch (Exception e) {
            System.err.println("Erreur lors de la récupération de l'utilisateur: " + e.getMessage());
            return null;
        }
    }

    // ==================== GESTION DES ÉTUDIANTS ====================

    /**
     * Récupérer un étudiant par son CNIE
     */
    public StudentDTO getStudentByCnie(String cnie) {
        try {
            return webClient.build()
                    .get()
                    .uri("lb://STUDENT-SERVICE/api/students/by-cnie/{cnie}", cnie)
                    .retrieve()
                    .bodyToMono(StudentDTO.class)
                    .block();
        } catch (Exception e) {
            System.err.println("Erreur lors de l'appel à Student Service (getStudentByCnie): " + e.getMessage());
            return null;
        }
    }

    /**
     * Créer un nouvel étudiant
     */
    public StudentDTO createStudent(StudentDTO student) {
        try {
            return webClient.build()
                    .post()
                    .uri("lb://STUDENT-SERVICE/api/students")
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(student)
                    .retrieve()
                    .bodyToMono(StudentDTO.class)
                    .block();
        } catch (Exception e) {
            System.err.println("Erreur lors de l'appel à Student Service (createStudent): " + e.getMessage());
            return null;
        }
    }

    /**
     * Vérifier si un étudiant existe
     */
    public boolean existsByCnie(String cnie) {
        try {
            StudentDTO student = getStudentByCnie(cnie);
            return student != null;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Récupérer un étudiant par son ID
     */
    public StudentDTO getStudentById(Long id) {
        try {
            return webClient.build()
                    .get()
                    .uri("lb://STUDENT-SERVICE/api/students/{id}", id)
                    .retrieve()
                    .bodyToMono(StudentDTO.class)
                    .block();
        } catch (Exception e) {
            System.err.println("Erreur lors de l'appel à Student Service (getStudentById): " + e.getMessage());
            return null;
        }
    }

    /**
     * Mettre à jour un étudiant
     */
    public StudentDTO updateStudent(Long id, StudentDTO student, String token) {
        try {
            return webClient.build()
                    .put()
                    .uri("lb://STUDENT-SERVICE/api/students/{id}", id)
                    .header("Authorization", "Bearer " + token)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(student)
                    .retrieve()
                    .bodyToMono(StudentDTO.class)
                    .block();
        } catch (Exception e) {
            System.err.println("Erreur lors de l'appel à Student Service (updateStudent): " + e.getMessage());
            return null;
        }
    }

    /**
     * Supprimer un étudiant
     */
    public boolean deleteStudent(Long id, String token) {
        try {
            webClient.build()
                    .delete()
                    .uri("lb://STUDENT-SERVICE/api/students/{id}", id)
                    .header("Authorization", "Bearer " + token)
                    .retrieve()
                    .bodyToMono(Void.class)
                    .block();
            return true;
        } catch (Exception e) {
            System.err.println("Erreur lors de la suppression: " + e.getMessage());
            return false;
        }
    }

    // ==================== MÉTHODE PRIVÉE ====================

    private Object buildRegisterBody(String cnie, String firstName, String lastName,
                                      String email, String password) {
        // Utiliser un Map pour le JSON (plus de multipart)
        java.util.Map<String, String> body = new java.util.HashMap<>();
        body.put("cnie", cnie);
        body.put("firstName", firstName);
        body.put("lastName", lastName);
        body.put("email", email);
        body.put("password", password);
        return body;
    }
}