package org.example.controller;

import org.example.dto.ClassRoomDTO;
import org.example.service.ClassRoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
@CrossOrigin(origins = "*")
public class ClassRoomController {

    @Autowired
    private ClassRoomService classRoomService;

    @GetMapping
    public ResponseEntity<List<ClassRoomDTO>> getAllClasses() {
        List<ClassRoomDTO> classes = classRoomService.findAll();
        return ResponseEntity.ok(classes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ClassRoomDTO> getClassById(@PathVariable Long id) {
        try {
            ClassRoomDTO classRoom = classRoomService.findById(id);
            return ResponseEntity.ok(classRoom);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ResponseEntity<?> createClass(@RequestBody ClassRoomDTO classRoomDTO) {
        try {
            ClassRoomDTO created = classRoomService.save(classRoomDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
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

