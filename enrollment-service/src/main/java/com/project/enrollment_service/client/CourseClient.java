package com.project.enrollment_service.client;

import com.project.enrollment_service.dto.CourseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.cloud.client.loadbalancer.LoadBalanced;

@Component
public class CourseClient {

    @Autowired
    @LoadBalanced
    private WebClient.Builder webClient;

    public CourseDTO getCourseById(Long id) {
        try {
            return webClient.build()
                    .get()
                    .uri("lb://COURSE-SERVICE/api/courses/{id}", id)
                    .retrieve()
                    .bodyToMono(CourseDTO.class)
                    .block();
        } catch (Exception e) {
            System.err.println("Erreur lors de l'appel à Course Service: " + e.getMessage());
            return null;
        }
    }
}