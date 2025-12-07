import React, { useState, useEffect } from 'react';
import { studentsAPI } from '../api/api';

function StudentsView() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    patronymic: '',
    address: '',
    birthDate: '',
    admissionYear: '',
  });

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await studentsAPI.getAll();
      setStudents(response.data);
    } catch (err) {
      setError('Ошибка загрузки списка учеников: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadStudents();
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await studentsAPI.search(searchTerm);
      setStudents(response.data);
    } catch (err) {
      setError('Ошибка поиска: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      if (editingStudent) {
        await studentsAPI.update(editingStudent.id, formData);
        setSuccess('Информация об ученике обновлена');
      } else {
        await studentsAPI.create(formData);
        setSuccess('Ученик создан');
      }
      setShowForm(false);
      setEditingStudent(null);
      resetForm();
      loadStudents();
    } catch (err) {
      setError('Ошибка операции: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData({
      lastName: student.lastName || '',
      firstName: student.firstName || '',
      patronymic: student.patronymic || '',
      address: student.address || '',
      birthDate: student.birthDate || '',
      admissionYear: student.admissionYear || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить этого ученика?')) return;
    setError('');
    try {
      await studentsAPI.delete(id);
      setSuccess('Ученик удален');
      loadStudents();
    } catch (err) {
      setError('Ошибка удаления: ' + (err.response?.data?.message || err.message));
    }
  };

  const resetForm = () => {
    setFormData({
      lastName: '',
      firstName: '',
      patronymic: '',
      address: '',
      birthDate: '',
      admissionYear: '',
    });
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <div className="search-box">
          <input
            type="text"
            placeholder="Поиск учеников (Фамилия,Имя,Отчество,адрес)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
            <button className="btn btn-primary" onClick={handleSearch}>
              Поиск
            </button>
            <button className="btn btn-secondary" onClick={() => { setSearchTerm(''); loadStudents(); }}>
              Сброс
            </button>
            <button className="btn btn-success" onClick={() => { resetForm(); setEditingStudent(null); setShowForm(true); }}>
              Добавить ученика
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h2>{editingStudent ? 'Редактировать ученика' : 'Добавить ученика'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Фамилия *</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Имя *</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Отчество</label>
              <input
                type="text"
                value={formData.patronymic}
                onChange={(e) => setFormData({ ...formData, patronymic: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Адрес</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Дата рождения (ГГГГ-ММ-ДД)</label>
              <input
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Год поступления</label>
              <input
                type="number"
                value={formData.admissionYear}
                onChange={(e) => setFormData({ ...formData, admissionYear: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingStudent ? 'Обновить' : 'Создать'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setShowForm(false); setEditingStudent(null); resetForm(); }}
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Список учеников</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Фамилия</th>
                <th>Имя</th>
                <th>Отчество</th>
                <th>Адрес</th>
                <th>Дата рождения</th>
                <th>Год поступления</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center' }}>Нет данных об учениках</td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.lastName}</td>
                    <td>{student.firstName}</td>
                    <td>{student.patronymic || '-'}</td>
                    <td>{student.address || '-'}</td>
                    <td>{student.birthDate || '-'}</td>
                    <td>{student.admissionYear || '-'}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        style={{ marginRight: '5px', padding: '5px 10px', fontSize: '12px' }}
                        onClick={() => handleEdit(student)}
                      >
                        Редактировать
                      </button>
                      <button
                        className="btn btn-danger"
                        style={{ padding: '5px 10px', fontSize: '12px' }}
                        onClick={() => handleDelete(student.id)}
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

export default StudentsView;
