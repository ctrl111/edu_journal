package org.example.controller;

import org.example.dto.AssessmentTypeDTO;
import org.example.service.AssessmentTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessment-types")
@CrossOrigin(origins = "*")
public class AssessmentTypeController {

    @Autowired
    private AssessmentTypeService assessmentTypeService;

    @GetMapping
    public ResponseEntity<List<AssessmentTypeDTO>> getAllAssessmentTypes() {
        List<AssessmentTypeDTO> types = assessmentTypeService.findAll();
        return ResponseEntity.ok(types);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AssessmentTypeDTO> getAssessmentTypeById(@PathVariable Long id) {
        try {
            AssessmentTypeDTO type = assessmentTypeService.findById(id);
            return ResponseEntity.ok(type);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}

