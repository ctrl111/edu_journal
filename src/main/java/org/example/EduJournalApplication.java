package org.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EntityScan("org.example.domain")
@EnableJpaRepositories(basePackages = "org.example.repository")
public class EduJournalApplication {
    public static void main(String[] args) {
        SpringApplication.run(EduJournalApplication.class, args);
        System.out.println("\n=========================================");
        System.out.println("Student Grade Journal API Server Started");
        System.out.println("API Base URL: http://localhost:8080/api");
        System.out.println("Swagger UI: http://localhost:8080/swagger-ui.html");
        System.out.println("=========================================\n");
    }
}

