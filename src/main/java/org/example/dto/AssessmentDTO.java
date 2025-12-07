package org.example.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDate;

public class AssessmentDTO {
    private Long id;
    private Long studentId;
    private Long subjectId;
    private Long classRoomId;
    private Long assessmentTypeId;
    private Integer value;
    
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate assessedOn;

    public AssessmentDTO() {}

    public AssessmentDTO(Long id, Long studentId, Long subjectId, Long classRoomId,
                        Long assessmentTypeId, Integer value, LocalDate assessedOn) {
        this.id = id;
        this.studentId = studentId;
        this.subjectId = subjectId;
        this.classRoomId = classRoomId;
        this.assessmentTypeId = assessmentTypeId;
        this.value = value;
        this.assessedOn = assessedOn;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public Long getSubjectId() { return subjectId; }
    public void setSubjectId(Long subjectId) { this.subjectId = subjectId; }

    public Long getClassRoomId() { return classRoomId; }
    public void setClassRoomId(Long classRoomId) { this.classRoomId = classRoomId; }

    public Long getAssessmentTypeId() { return assessmentTypeId; }
    public void setAssessmentTypeId(Long assessmentTypeId) { this.assessmentTypeId = assessmentTypeId; }

    public Integer getValue() { return value; }
    public void setValue(Integer value) { this.value = value; }

    public LocalDate getAssessedOn() { return assessedOn; }
    public void setAssessedOn(LocalDate assessedOn) { this.assessedOn = assessedOn; }
}

