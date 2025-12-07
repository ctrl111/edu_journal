package org.example.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "assessment_types")
public class AssessmentType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "assessment_type_id")
    private Long id;

    @Column(name = "code", nullable = false, unique = true)
    private String code;    // Q1, Q2, H1, YR, EXAM, FINAL

    @Column(name = "label", nullable = false)
    private String label;   // human readable

    public AssessmentType() { }

    public AssessmentType(String code, String label) {
        this.code = code;
        this.label = label;
    }

    public Long getId() { return id; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }
}
