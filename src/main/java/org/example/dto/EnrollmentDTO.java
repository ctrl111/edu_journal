package org.example.dto;

public class EnrollmentDTO {
    private Long id;
    private Long studentId;
    private Long classRoomId;

    public EnrollmentDTO() {}

    public EnrollmentDTO(Long id, Long studentId, Long classRoomId) {
        this.id = id;
        this.studentId = studentId;
        this.classRoomId = classRoomId;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public Long getClassRoomId() { return classRoomId; }
    public void setClassRoomId(Long classRoomId) { this.classRoomId = classRoomId; }
}

