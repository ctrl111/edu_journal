package org.example.service;

import org.example.domain.Enrollment;
import org.example.domain.Student;
import org.example.domain.ClassRoom;
import org.example.dto.EnrollmentDTO;
import org.example.repository.EnrollmentRepository;
import org.example.repository.StudentRepository;
import org.example.repository.ClassRoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class EnrollmentService {

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ClassRoomRepository classRoomRepository;

    public List<EnrollmentDTO> findAll() {
        return enrollmentRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public EnrollmentDTO save(EnrollmentDTO dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        ClassRoom classRoom = classRoomRepository.findById(dto.getClassRoomId())
                .orElseThrow(() -> new RuntimeException("ClassRoom not found"));
        
        // Check if enrollment already exists
        enrollmentRepository.findByStudentIdAndClassRoomId(dto.getStudentId(), dto.getClassRoomId())
                .ifPresent(existing -> {
                    throw new RuntimeException("Student is already enrolled in this class");
                });
        
        Enrollment enrollment = new Enrollment(student, classRoom);
        enrollment = enrollmentRepository.save(enrollment);
        return toDTO(enrollment);
    }

    private EnrollmentDTO toDTO(Enrollment enrollment) {
        return new EnrollmentDTO(
                enrollment.getId(),
                enrollment.getStudent().getId(),
                enrollment.getClassRoom().getId()
        );
    }
}

