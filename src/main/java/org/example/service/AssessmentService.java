package org.example.service;

import org.example.domain.Assessment;
import org.example.domain.Student;
import org.example.domain.Subject;
import org.example.domain.ClassRoom;
import org.example.domain.AssessmentType;
import org.example.dto.AssessmentDTO;
import org.example.repository.AssessmentRepository;
import org.example.repository.StudentRepository;
import org.example.repository.SubjectRepository;
import org.example.repository.ClassRoomRepository;
import org.example.repository.AssessmentTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AssessmentService {

    @Autowired
    private AssessmentRepository assessmentRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private SubjectRepository subjectRepository;

    @Autowired
    private ClassRoomRepository classRoomRepository;

    @Autowired
    private AssessmentTypeRepository assessmentTypeRepository;

    public List<AssessmentDTO> findAll() {
        return assessmentRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public AssessmentDTO findById(Long id) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assessment not found with id: " + id));
        return toDTO(assessment);
    }

    public AssessmentDTO save(AssessmentDTO dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        Subject subject = subjectRepository.findById(dto.getSubjectId())
                .orElseThrow(() -> new RuntimeException("Subject not found"));
        ClassRoom classRoom = classRoomRepository.findById(dto.getClassRoomId())
                .orElseThrow(() -> new RuntimeException("ClassRoom not found"));
        AssessmentType type = assessmentTypeRepository.findById(dto.getAssessmentTypeId())
                .orElseThrow(() -> new RuntimeException("AssessmentType not found"));
        
        Assessment assessment = new Assessment(
                student, subject, classRoom, type,
                dto.getValue(),
                dto.getAssessedOn() != null ? dto.getAssessedOn() : LocalDate.now()
        );
        assessment = assessmentRepository.save(assessment);
        return toDTO(assessment);
    }

    public AssessmentDTO update(Long id, AssessmentDTO dto) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assessment not found with id: " + id));
        
        assessment.setValue(dto.getValue());
        if (dto.getAssessedOn() != null) {
            assessment.setAssessedOn(dto.getAssessedOn());
        }
        
        assessment = assessmentRepository.save(assessment);
        return toDTO(assessment);
    }

    private AssessmentDTO toDTO(Assessment assessment) {
        return new AssessmentDTO(
                assessment.getId(),
                assessment.getStudent().getId(),
                assessment.getSubject().getId(),
                assessment.getClassRoom().getId(),
                assessment.getType().getId(),
                assessment.getValue(),
                assessment.getAssessedOn()
        );
    }
}

