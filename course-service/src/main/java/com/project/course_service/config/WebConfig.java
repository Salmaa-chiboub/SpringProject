package com.project.course_service.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${course.image.storage.path:./uploads/course-images/}")
    private String imageStoragePath;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Exposer le dossier des images
        registry.addResourceHandler("/api/courses/images/**")
                .addResourceLocations("file:" + imageStoragePath);
    }
}