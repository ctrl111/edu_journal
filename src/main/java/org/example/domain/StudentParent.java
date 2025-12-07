package org.example.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "student_parent",
       indexes = {
           @Index(name = "idx_student_parent_student", columnList = "student_id"),
           @Index(name = "idx_student_parent_parent", columnList = "parent_id")
       })
public class StudentParent {

    @EmbeddedId
    private StudentParentId id;

    @ManyToOne(optional = false)
    @MapsId("studentId")
    @JoinColumn(name = "student_id")
    private Student student;

    @ManyToOne(optional = false)
    @MapsId("parentId")
    @JoinColumn(name = "parent_id")
    private Parent parent;

    @Column(name = "relation")
    private String relation; // mother / father / guardian / stepfather / stepmother etc.

    public StudentParent() { }

    public StudentParent(Student student, Parent parent, String relation) {
        this.student = student;
        this.parent = parent;
        this.relation = relation;
        this.id = new StudentParentId(student.getId(), parent.getId());
    }

    public StudentParentId getId() { return id; }

    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }

    public Parent getParent() { return parent; }
    public void setParent(Parent parent) { this.parent = parent; }

    public String getRelation() { return relation; }
    public void setRelation(String relation) { this.relation = relation; }
}
