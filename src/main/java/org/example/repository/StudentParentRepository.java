package org.example.repository;

import org.example.domain.StudentParent;
import org.example.domain.StudentParentId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentParentRepository extends JpaRepository<StudentParent, StudentParentId> {
    List<StudentParent> findByStudentId(Long studentId);
    List<StudentParent> findByParentId(Long parentId);
    Optional<StudentParent> findByStudentIdAndParentId(Long studentId, Long parentId);
}

