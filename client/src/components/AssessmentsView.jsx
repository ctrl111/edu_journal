import React, { useState, useEffect } from 'react';
import { assessmentsAPI, studentsAPI, subjectsAPI, classesAPI, assessmentTypesAPI } from '../api/api';

function AssessmentsView() {
  const [assessments, setAssessments] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [classes, setClasses] = useState([]);
  const [assessmentTypes, setAssessmentTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingAssessment, setEditingAssessment] = useState(null);
  const [formData, setFormData] = useState({
    studentId: '',
    subjectId: '',
    classRoomId: '',
    assessmentTypeId: '',
    value: '',
    assessedOn: '',
  });

  useEffect(() => {
    loadAssessments();
    loadStudents();
    loadSubjects();
    loadClasses();
    loadAssessmentTypes();
  }, []);

  const loadAssessments = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await assessmentsAPI.getAll();
      setAssessments(response.data);
    } catch (err) {
      setError('Ошибка загрузки списка оценок: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const loadStudents = async () => {
    try {
      const response = await studentsAPI.getAll();
      setStudents(response.data);
    } catch (err) {
      console.error('Ошибка загрузки учеников:', err);
    }
  };

  const loadSubjects = async () => {
    try {
      const response = await subjectsAPI.getAll();
      setSubjects(response.data);
    } catch (err) {
      console.error('Ошибка загрузки предметов:', err);
    }
  };

  const loadClasses = async () => {
    try {
      const response = await classesAPI.getAll();
      setClasses(response.data);
    } catch (err) {
      console.error('Ошибка загрузки классов:', err);
    }
  };

  const loadAssessmentTypes = async () => {
    try {
      const response = await assessmentTypesAPI.getAll();
      setAssessmentTypes(response.data);
    } catch (err) {
      console.error('Ошибка загрузки типов оценок:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const data = {
        studentId: parseInt(formData.studentId),
        subjectId: parseInt(formData.subjectId),
        classRoomId: parseInt(formData.classRoomId),
        assessmentTypeId: parseInt(formData.assessmentTypeId),
        value: parseInt(formData.value),
        assessedOn: formData.assessedOn || new Date().toISOString().split('T')[0],
      };
      if (editingAssessment) {
        await assessmentsAPI.update(editingAssessment.id, data);
        setSuccess('Оценка обновлена');
      } else {
        await assessmentsAPI.create(data);
        setSuccess('Оценка создана');
      }
      setShowForm(false);
      setEditingAssessment(null);
      resetForm();
      loadAssessments();
    } catch (err) {
      setError('Ошибка операции: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEdit = (assessment) => {
    setEditingAssessment(assessment);
    setFormData({
      studentId: assessment.studentId.toString(),
      subjectId: assessment.subjectId.toString(),
      classRoomId: assessment.classRoomId.toString(),
      assessmentTypeId: assessment.assessmentTypeId.toString(),
      value: assessment.value.toString(),
      assessedOn: assessment.assessedOn || '',
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      studentId: '',
      subjectId: '',
      classRoomId: '',
      assessmentTypeId: '',
      value: '',
      assessedOn: '',
    });
  };

  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? `${student.lastName} ${student.firstName}` : `ID: ${studentId}`;
  };

  const getSubjectName = (subjectId) => {
    const subject = subjects.find(s => s.id === subjectId);
    return subject ? subject.name : `ID: ${subjectId}`;
  };

  const getClassName = (classRoomId) => {
    const cls = classes.find(c => c.id === classRoomId);
    return cls ? `${cls.grade}${cls.letter}` : `ID: ${classRoomId}`;
  };

  const getTypeName = (typeId) => {
    const type = assessmentTypes.find(t => t.id === typeId);
    return type ? type.label : `ID: ${typeId}`;
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <button className="btn btn-success" onClick={() => { resetForm(); setEditingAssessment(null); setShowForm(true); }}>
          Добавить оценку
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h2>{editingAssessment ? 'Редактировать оценку' : 'Добавить оценку'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Ученик *</label>
              <select
                required
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                disabled={!!editingAssessment}
              >
                <option value="">Выберите ученика</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.lastName} {student.firstName} {student.patronymic || ''}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Предмет *</label>
              <select
                required
                value={formData.subjectId}
                onChange={(e) => setFormData({ ...formData, subjectId: e.target.value })}
                disabled={!!editingAssessment}
              >
                <option value="">Выберите предмет</option>
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Класс *</label>
              <select
                required
                value={formData.classRoomId}
                onChange={(e) => setFormData({ ...formData, classRoomId: e.target.value })}
                disabled={!!editingAssessment}
              >
                <option value="">Выберите класс</option>
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.grade}{cls.letter} ({cls.academicYear})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Тип оценки *</label>
              <select
                required
                value={formData.assessmentTypeId}
                onChange={(e) => setFormData({ ...formData, assessmentTypeId: e.target.value })}
                disabled={!!editingAssessment}
              >
                <option value="">Выберите тип</option>
                {assessmentTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.label} ({type.code})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Оценка (1-5) *</label>
              <input
                type="number"
                required
                min="1"
                max="5"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Дата оценки</label>
              <input
                type="date"
                value={formData.assessedOn}
                onChange={(e) => setFormData({ ...formData, assessedOn: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingAssessment ? 'Обновить' : 'Создать'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setShowForm(false); setEditingAssessment(null); resetForm(); }}
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Список оценок</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Ученик</th>
                <th>Предмет</th>
                <th>Класс</th>
                <th>Тип</th>
                <th>Оценка</th>
                <th>Дата</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {assessments.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center' }}>Нет данных об оценках</td>
                </tr>
              ) : (
                assessments.map((assessment) => (
                  <tr key={assessment.id}>
                    <td>{assessment.id}</td>
                    <td>{getStudentName(assessment.studentId)}</td>
                    <td>{getSubjectName(assessment.subjectId)}</td>
                    <td>{getClassName(assessment.classRoomId)}</td>
                    <td>{getTypeName(assessment.assessmentTypeId)}</td>
                    <td>{assessment.value}</td>
                    <td>{assessment.assessedOn || '-'}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        style={{ padding: '5px 10px', fontSize: '12px' }}
                        onClick={() => handleEdit(assessment)}
                      >
                        Редактировать
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AssessmentsView;
