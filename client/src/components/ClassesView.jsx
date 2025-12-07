import React, { useState, useEffect } from 'react';
import { classesAPI } from '../api/api';

function ClassesView() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    grade: '',
    letter: '',
    academicYear: '',
  });

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await classesAPI.getAll();
      setClasses(response.data);
    } catch (err) {
      setError('Ошибка загрузки списка классов: ' + (err.response?.data?.message || err.message));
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
        grade: parseInt(formData.grade),
        letter: formData.letter,
        academicYear: parseInt(formData.academicYear),
      };
      await classesAPI.create(data);
      setSuccess('Класс создан');
      setShowForm(false);
      setFormData({ grade: '', letter: '', academicYear: '' });
      loadClasses();
    } catch (err) {
      setError('Ошибка операции: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <button className="btn btn-success" onClick={() => setShowForm(true)}>
          Добавить класс
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h2>Добавить класс</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Класс *</label>
              <input
                type="number"
                required
                min="1"
                max="12"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Буква класса *</label>
              <input
                type="text"
                required
                maxLength="1"
                value={formData.letter}
                onChange={(e) => setFormData({ ...formData, letter: e.target.value.toUpperCase() })}
              />
            </div>
            <div className="form-group">
              <label>Учебный год *</label>
              <input
                type="number"
                required
                value={formData.academicYear}
                onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Создать
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setShowForm(false); setFormData({ grade: '', letter: '', academicYear: '' }); }}
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Список классов</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Класс</th>
                <th>Класс</th>
                <th>Буква</th>
                <th>Учебный год</th>
              </tr>
            </thead>
            <tbody>
              {classes.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center' }}>Нет данных о классах</td>
                </tr>
              ) : (
                classes.map((cls) => (
                  <tr key={cls.id}>
                    <td>{cls.id}</td>
                    <td>{cls.grade}{cls.letter}</td>
                    <td>{cls.grade}</td>
                    <td>{cls.letter}</td>
                    <td>{cls.academicYear}</td>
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

export default ClassesView;
