import React, { useState, useEffect } from 'react';
import { studentParentsAPI, studentsAPI, parentsAPI } from '../api/api';

function StudentParentsView() {
  const [relationships, setRelationships] = useState([]);
  const [students, setStudents] = useState([]);
  const [parents, setParents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    studentId: '',
    parentId: '',
    relation: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [relationshipsRes, studentsRes, parentsRes] = await Promise.all([
        studentParentsAPI.getAll(),
        studentsAPI.getAll(),
        parentsAPI.getAll(),
      ]);
      setRelationships(relationshipsRes.data);
      setStudents(studentsRes.data);
      setParents(parentsRes.data);
    } catch (err) {
      setError('Ошибка загрузки данных: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const data = {
        studentId: parseInt(formData.studentId),
        parentId: parseInt(formData.parentId),
        relation: formData.relation,
      };
      await studentParentsAPI.create(data);
      setSuccess('Связь создана');
      setShowForm(false);
      setFormData({ studentId: '', parentId: '', relation: '' });
      loadData();
    } catch (err) {
      setError('Ошибка операции: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (studentId, parentId) => {
    if (!window.confirm('Вы уверены, что хотите удалить эту связь?')) {
      return;
    }
    setError('');
    setSuccess('');
    try {
      await studentParentsAPI.delete(studentId, parentId);
      setSuccess('Связь удалена');
      loadData();
    } catch (err) {
      setError('Ошибка удаления: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <button className="btn btn-success" onClick={() => setShowForm(true)}>
          Добавить связь ученик-родитель
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h2>Добавить связь ученик-родитель</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Ученик *</label>
              <select
                required
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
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
              <label>Родитель *</label>
              <select
                required
                value={formData.parentId}
                onChange={(e) => setFormData({ ...formData, parentId: e.target.value })}
              >
                <option value="">Выберите родителя</option>
                {parents.map((parent) => (
                  <option key={parent.id} value={parent.id}>
                    {parent.fullName}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Родство *</label>
              <input
                type="text"
                required
                placeholder="Например: отец, мать, опекун, отчим, мачеха"
                value={formData.relation}
                onChange={(e) => setFormData({ ...formData, relation: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Создать
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setFormData({ studentId: '', parentId: '', relation: '' });
                }}
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Связи ученик-родитель</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Ученик</th>
                <th>Родитель</th>
                <th>Родство</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {relationships.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center' }}>
                    Нет связей между учениками и родителями
                  </td>
                </tr>
              ) : (
                relationships.map((rel) => (
                  <tr key={`${rel.studentId}-${rel.parentId}`}>
                    <td>{rel.studentName || `ID: ${rel.studentId}`}</td>
                    <td>{rel.parentName || `ID: ${rel.parentId}`}</td>
                    <td>{rel.relation || '-'}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(rel.studentId, rel.parentId)}
                      >
                        Удалить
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

export default StudentParentsView;

