package org.example.controller;

import org.example.dto.StudentParentDTO;
import org.example.service.StudentParentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student-parents")
@CrossOrigin(origins = "*")
public class StudentParentController {

    @Autowired
    private StudentParentService studentParentService;

    @GetMapping
    public ResponseEntity<List<StudentParentDTO>> getAllRelationships() {
        List<StudentParentDTO> relationships = studentParentService.findAll();
        return ResponseEntity.ok(relationships);
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<StudentParentDTO>> getParentsByStudent(@PathVariable Long studentId) {
        List<StudentParentDTO> relationships = studentParentService.findByStudentId(studentId);
        return ResponseEntity.ok(relationships);
    }

    @GetMapping("/parent/{parentId}")
    public ResponseEntity<List<StudentParentDTO>> getStudentsByParent(@PathVariable Long parentId) {
        List<StudentParentDTO> relationships = studentParentService.findByParentId(parentId);
        return ResponseEntity.ok(relationships);
    }

    @PostMapping
    public ResponseEntity<?> createRelationship(@RequestBody StudentParentDTO dto) {
        try {
            StudentParentDTO created = studentParentService.save(dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @DeleteMapping("/student/{studentId}/parent/{parentId}")
    public ResponseEntity<?> deleteRelationship(
            @PathVariable Long studentId,
            @PathVariable Long parentId) {
        try {
            studentParentService.delete(studentId, parentId);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    private static class ErrorResponse {
        private String message;

        public ErrorResponse(String message) {
            this.message = message;
        }

        public String getMessage() {
            return message;
        }
    }
}

