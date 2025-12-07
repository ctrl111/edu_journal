package org.example.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "classes",
       uniqueConstraints = @UniqueConstraint(columnNames = {"grade", "letter", "academic_year"}))
public class ClassRoom {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "class_id")
    private Long id;

    @Column(name = "grade", nullable = false)
    private Short grade;

    @Column(name = "letter", nullable = false, length = 1)
    private String letter;

    @Column(name = "academic_year", nullable = false)
    private Integer academicYear;

    public ClassRoom() { }

    public ClassRoom(Short grade, String letter, Integer academicYear) {
        this.grade = grade;
        this.letter = letter;
        this.academicYear = academicYear;
    }

    public Long getId() { return id; }

    public Short getGrade() { return grade; }
    public void setGrade(Short grade) { this.grade = grade; }

    public String getLetter() { return letter; }
    public void setLetter(String letter) { this.letter = letter; }

    public Integer getAcademicYear() { return academicYear; }
    public void setAcademicYear(Integer academicYear) { this.academicYear = academicYear; }

    @Transient
    public String getCode() {
        return grade + letter;
    }

    @Override
    public String toString() {
        return getCode() + " (" + academicYear + ")";
    }
}
