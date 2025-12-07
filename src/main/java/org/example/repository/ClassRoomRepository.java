package org.example.repository;

import org.example.domain.ClassRoom;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ClassRoomRepository extends JpaRepository<ClassRoom, Long> {
    Optional<ClassRoom> findByGradeAndLetterAndAcademicYear(Short grade, String letter, Integer academicYear);
}

