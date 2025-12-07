import React, { useState, useEffect } from 'react';
import { enrollmentsAPI, studentsAPI, classesAPI } from '../api/api';

function EnrollmentsView() {
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    studentId: '',
    classRoomId: '',
  });

  useEffect(() => {
    loadEnrollments();
    loadStudents();
    loadClasses();
  }, []);

  const loadEnrollments = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await enrollmentsAPI.getAll();
      setEnrollments(response.data);
    } catch (err) {
      setError('Ошибка загрузки списка регистраций: ' + (err.response?.data?.message || err.message));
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

  const loadClasses = async () => {
    try {
      const response = await classesAPI.getAll();
      setClasses(response.data);
    } catch (err) {
      console.error('Ошибка загрузки классов:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const data = {
        studentId: parseInt(formData.studentId),
        classRoomId: parseInt(formData.classRoomId),
      };
      await enrollmentsAPI.create(data);
      setSuccess('Ученик зарегистрирован в класс');
      setShowForm(false);
      setFormData({ studentId: '', classRoomId: '' });
      loadEnrollments();
    } catch (err) {
      setError('Ошибка операции: ' + (err.response?.data?.message || err.message));
    }
  };

  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? `${student.lastName} ${student.firstName}` : `ID: ${studentId}`;
  };

  const getClassName = (classRoomId) => {
    const cls = classes.find(c => c.id === classRoomId);
    return cls ? `${cls.grade}${cls.letter}` : `ID: ${classRoomId}`;
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <button className="btn btn-success" onClick={() => setShowForm(true)}>
          Зарегистрировать ученика в класс
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h2>Зарегистрировать ученика в класс</h2>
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
              <label>Класс *</label>
              <select
                required
                value={formData.classRoomId}
                onChange={(e) => setFormData({ ...formData, classRoomId: e.target.value })}
              >
                <option value="">Выберите класс</option>
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.grade}{cls.letter} ({cls.academicYear})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Зарегистрировать
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setShowForm(false); setFormData({ studentId: '', classRoomId: '' }); }}
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Список регистраций</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Ученик</th>
                <th>Класс</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.length === 0 ? (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center' }}>Нет данных о регистрациях</td>
                </tr>
              ) : (
                enrollments.map((enrollment) => (
                  <tr key={enrollment.id}>
                    <td>{enrollment.id}</td>
                    <td>{getStudentName(enrollment.studentId)}</td>
                    <td>{getClassName(enrollment.classRoomId)}</td>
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

export default EnrollmentsView;
