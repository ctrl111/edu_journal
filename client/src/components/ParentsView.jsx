import React, { useState, useEffect } from 'react';
import { parentsAPI } from '../api/api';

function ParentsView() {
  const [parents, setParents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
  });

  useEffect(() => {
    loadParents();
  }, []);

  const loadParents = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await parentsAPI.getAll();
      setParents(response.data);
    } catch (err) {
      setError('Ошибка загрузки списка родителей: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await parentsAPI.create(formData);
      setSuccess('Родитель создан');
      setShowForm(false);
      setFormData({ fullName: '', address: '' });
      loadParents();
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
          Добавить родителя
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h2>Добавить родителя</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>ФИО *</label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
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
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Создать
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setShowForm(false); setFormData({ fullName: '', address: '' }); }}
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Список родителей</h2>
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>ФИО</th>
                <th>Адрес</th>
              </tr>
            </thead>
            <tbody>
              {parents.length === 0 ? (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center' }}>Нет данных о родителях</td>
                </tr>
              ) : (
                parents.map((parent) => (
                  <tr key={parent.id}>
                    <td>{parent.id}</td>
                    <td>{parent.fullName}</td>
                    <td>{parent.address || '-'}</td>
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

export default ParentsView;
