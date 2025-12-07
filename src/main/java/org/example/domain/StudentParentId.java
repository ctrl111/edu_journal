package org.example.domain;

import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class StudentParentId implements Serializable {

    private Long studentId;
    private Long parentId;

    public StudentParentId() { }

    public StudentParentId(Long studentId, Long parentId) {
        this.studentId = studentId;
        this.parentId = parentId;
    }

    public Long getStudentId() { return studentId; }
    public Long getParentId() { return parentId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof StudentParentId that)) return false;
        return Objects.equals(studentId, that.studentId)
                && Objects.equals(parentId, that.parentId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(studentId, parentId);
    }
}
