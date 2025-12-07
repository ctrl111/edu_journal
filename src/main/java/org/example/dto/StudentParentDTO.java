package org.example.dto;

public class StudentParentDTO {
    private Long studentId;
    private Long parentId;
    private String relation;
    private String studentName; // For display purposes
    private String parentName;   // For display purposes

    public StudentParentDTO() {}

    public StudentParentDTO(Long studentId, Long parentId, String relation) {
        this.studentId = studentId;
        this.parentId = parentId;
        this.relation = relation;
    }

    public StudentParentDTO(Long studentId, Long parentId, String relation, String studentName, String parentName) {
        this.studentId = studentId;
        this.parentId = parentId;
        this.relation = relation;
        this.studentName = studentName;
        this.parentName = parentName;
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public Long getParentId() { return parentId; }
    public void setParentId(Long parentId) { this.parentId = parentId; }

    public String getRelation() { return relation; }
    public void setRelation(String relation) { this.relation = relation; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public String getParentName() { return parentName; }
    public void setParentName(String parentName) { this.parentName = parentName; }
}

