package org.example.dto;

public class AssessmentTypeDTO {
    private Long id;
    private String code;
    private String label;

    public AssessmentTypeDTO() {}

    public AssessmentTypeDTO(Long id, String code, String label) {
        this.id = id;
        this.code = code;
        this.label = label;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }
}

