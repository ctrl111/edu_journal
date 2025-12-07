package org.example.service;

import org.example.domain.StudentParent;
import org.example.domain.Student;
import org.example.domain.Parent;
import org.example.dto.StudentParentDTO;
import org.example.repository.StudentParentRepository;
import org.example.repository.StudentRepository;
import org.example.repository.ParentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class StudentParentService {

    @Autowired
    private StudentParentRepository studentParentRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ParentRepository parentRepository;

    public List<StudentParentDTO> findAll() {
        return studentParentRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<StudentParentDTO> findByStudentId(Long studentId) {
        return studentParentRepository.findByStudentId(studentId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<StudentParentDTO> findByParentId(Long parentId) {
        return studentParentRepository.findByParentId(parentId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public StudentParentDTO save(StudentParentDTO dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        Parent parent = parentRepository.findById(dto.getParentId())
                .orElseThrow(() -> new RuntimeException("Parent not found"));

        // Check if relationship already exists
        studentParentRepository.findByStudentIdAndParentId(dto.getStudentId(), dto.getParentId())
                .ifPresent(existing -> {
                    throw new RuntimeException("Relationship between this student and parent already exists");
                });

        StudentParent studentParent = new StudentParent(student, parent, dto.getRelation());
        studentParent = studentParentRepository.save(studentParent);
        return toDTO(studentParent);
    }

    public void delete(Long studentId, Long parentId) {
        StudentParent studentParent = studentParentRepository
                .findByStudentIdAndParentId(studentId, parentId)
                .orElseThrow(() -> new RuntimeException("Student-Parent relationship not found"));
        studentParentRepository.delete(studentParent);
    }

    private StudentParentDTO toDTO(StudentParent studentParent) {
        Student student = studentParent.getStudent();
        Parent parent = studentParent.getParent();
        String studentName = student.getLastName() + " " + student.getFirstName() +
                (student.getPatronymic() != null ? " " + student.getPatronymic() : "");
        String parentName = parent.getFullName();

        return new StudentParentDTO(
                student.getId(),
                parent.getId(),
                studentParent.getRelation(),
                studentName,
                parentName
        );
    }
}

