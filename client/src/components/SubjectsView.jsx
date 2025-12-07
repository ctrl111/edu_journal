import React, { useState, useEffect } from 'react';
import { subjectsAPI } from '../api/api';

function SubjectsView() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [formData, setFormData] = useState({ name: '' });

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await subjectsAPI.getAll();
      setSubjects(response.data);
    } catch (err) {
      setError('Ошибка загрузки списка предметов: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadSubjects();
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await subjectsAPI.search(searchTerm);
      setSubjects(response.data);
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
      if (editingSubject) {
        await subjectsAPI.update(editingSubject.id, formData);
        setSuccess('Предмет обновлен');
      } else {
        await subjectsAPI.create(formData);
        setSuccess('Предмет создан');
      }
      setShowForm(false);
      setEditingSubject(null);
      setFormData({ name: '' });
      loadSubjects();
    } catch (err) {
      setError('Ошибка операции: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEdit = (subject) => {
    setEditingSubject(subject);
    setFormData({ name: subject.name || '' });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот предмет?')) return;
    setError('');
    try {
      await subjectsAPI.delete(id);
      setSuccess('Предмет удален');
      loadSubjects();
    } catch (err) {
      setError('Ошибка удаления: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <div className="search-box">
          <input
            type="text"
            placeholder="Поиск предметов..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
            <button className="btn btn-primary" onClick={handleSearch}>
              Поиск
            </button>
            <button className="btn btn-secondary" onClick={() => { setSearchTerm(''); loadSubjects(); }}>
              Сброс
            </button>
            <button className="btn btn-success" onClick={() => { setFormData({ name: '' }); setEditingSubject(null); setShowForm(true); }}>
              Добавить предмет
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h2>{editingSubject ? 'Редактировать предмет' : 'Добавить предмет'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Название предмета *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingSubject ? 'Обновить' : 'Создать'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setShowForm(false); setEditingSubject(null); setFormData({ name: '' }); }}
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Список предметов</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Название</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {subjects.length === 0 ? (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center' }}>Нет данных о предметах</td>
                </tr>
              ) : (
                subjects.map((subject) => (
                  <tr key={subject.id}>
                    <td>{subject.id}</td>
                    <td>{subject.name}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        style={{ marginRight: '5px', padding: '5px 10px', fontSize: '12px' }}
                        onClick={() => handleEdit(subject)}
                      >
                        Редактировать
                      </button>
                      <button
                        className="btn btn-danger"
                        style={{ padding: '5px 10px', fontSize: '12px' }}
                        onClick={() => handleDelete(subject.id)}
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

export default SubjectsView;
