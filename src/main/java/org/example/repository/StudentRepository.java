package org.example.repository;

import org.example.domain.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    
    @Query("SELECT s FROM Student s WHERE " +
           "LOWER(s.lastName) LIKE LOWER(CONCAT('%', :term, '%')) OR " +
           "LOWER(s.firstName) LIKE LOWER(CONCAT('%', :term, '%')) OR " +
           "LOWER(s.patronymic) LIKE LOWER(CONCAT('%', :term, '%')) OR " +
           "LOWER(s.address) LIKE LOWER(CONCAT('%', :term, '%'))")
    List<Student> search(@Param("term") String term);
}

