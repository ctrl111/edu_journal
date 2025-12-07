package org.example.dto;

public class ClassRoomDTO {
    private Long id;
    private Short grade;
    private String letter;
    private Integer academicYear;

    public ClassRoomDTO() {}

    public ClassRoomDTO(Long id, Short grade, String letter, Integer academicYear) {
        this.id = id;
        this.grade = grade;
        this.letter = letter;
        this.academicYear = academicYear;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Short getGrade() { return grade; }
    public void setGrade(Short grade) { this.grade = grade; }

    public String getLetter() { return letter; }
    public void setLetter(String letter) { this.letter = letter; }

    public Integer getAcademicYear() { return academicYear; }
    public void setAcademicYear(Integer academicYear) { this.academicYear = academicYear; }

    public String getCode() {
        return grade + letter;
    }
}

