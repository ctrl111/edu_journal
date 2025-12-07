package org.example.domain;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "assessments",
       indexes = {
           @Index(name = "idx_assessment_student", columnList = "student_id"),
           @Index(name = "idx_assessment_subject", columnList = "subject_id"),
           @Index(name = "idx_assessment_class", columnList = "class_id"),
           @Index(name = "idx_assessment_date", columnList = "assessed_on")
       })
public class Assessment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "assessment_id")
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "student_id")
    private Student student;

    @ManyToOne(optional = false)
    @JoinColumn(name = "subject_id")
    private Subject subject;

    @ManyToOne(optional = false)
    @JoinColumn(name = "class_id")
    private ClassRoom classRoom;

    @ManyToOne(optional = false)
    @JoinColumn(name = "assessment_type_id")
    private AssessmentType type;

    @Column(name = "value", nullable = false)
    private Integer value;

    @Column(name = "assessed_on")
    private LocalDate assessedOn;

    public Assessment() { }

    public Assessment(Student student, Subject subject,
                      ClassRoom classRoom, AssessmentType type,
                      Integer value, LocalDate assessedOn) {
        this.student = student;
        this.subject = subject;
        this.classRoom = classRoom;
        this.type = type;
        this.value = value;
        this.assessedOn = assessedOn;
    }

    public Long getId() { return id; }

    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }

    public Subject getSubject() { return subject; }
    public void setSubject(Subject subject) { this.subject = subject; }

    public ClassRoom getClassRoom() { return classRoom; }
    public void setClassRoom(ClassRoom classRoom) { this.classRoom = classRoom; }

    public AssessmentType getType() { return type; }
    public void setType(AssessmentType type) { this.type = type; }

    public Integer getValue() { return value; }
    public void setValue(Integer value) { this.value = value; }

    public LocalDate getAssessedOn() { return assessedOn; }
    public void setAssessedOn(LocalDate assessedOn) { this.assessedOn = assessedOn; }
}
