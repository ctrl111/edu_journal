package org.example.service;

import org.example.domain.AssessmentType;
import org.example.dto.AssessmentTypeDTO;
import org.example.repository.AssessmentTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AssessmentTypeService {

    @Autowired
    private AssessmentTypeRepository assessmentTypeRepository;

    public List<AssessmentTypeDTO> findAll() {
        return assessmentTypeRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public AssessmentTypeDTO findById(Long id) {
        AssessmentType type = assessmentTypeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("AssessmentType not found with id: " + id));
        return toDTO(type);
    }

    private AssessmentTypeDTO toDTO(AssessmentType type) {
        return new AssessmentTypeDTO(type.getId(), type.getCode(), type.getLabel());
    }
}

