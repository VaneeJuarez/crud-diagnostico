import React, { useState, useEffect } from 'react';
import './App.css';
import EstudianteForm from './components/EstudianteForm';
import EstudianteList from './components/EstudianteList';
import {
  getEstudiantes,
  createEstudiante,
  updateEstudiante,
  deleteEstudiante,
} from './services/api';

function App() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingEstudiante, setEditingEstudiante] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchEstudiantes();
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchEstudiantes = async () => {
    try {
      setLoading(true);
      const response = await getEstudiantes();
      setEstudiantes(response.data);
    } catch (error) {
      showNotification('Error al cargar los estudiantes', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (formData) => {
    try {
      if (editingEstudiante) {
        await updateEstudiante(editingEstudiante.id, formData);
        showNotification('Estudiante actualizado correctamente');
        setEditingEstudiante(null);
      } else {
        await createEstudiante(formData);
        showNotification('Estudiante creado correctamente');
      }
      fetchEstudiantes();
    } catch (error) {
      showNotification('Error al guardar el estudiante', 'error');
    }
  };

  const handleEdit = (estudiante) => {
    setEditingEstudiante(estudiante);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setEditingEstudiante(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este estudiante?')) return;
    try {
      await deleteEstudiante(id);
      showNotification('Estudiante eliminado correctamente');
      fetchEstudiantes();
    } catch (error) {
      showNotification('Error al eliminar el estudiante', 'error');
    }
  };

  return (
    <div className="App">
      <h1>Gestión de Estudiantes</h1>

      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}

      <EstudianteForm
        estudiante={editingEstudiante}
        onSave={handleSave}
        onCancel={handleCancel}
      />

      <EstudianteList
        estudiantes={estudiantes}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
