import React, { useState, useEffect } from 'react';

const initialForm = {
  nombre_completo: '',
  matricula: '',
  carrera: '',
  correo: '',
};

export default function EstudianteForm({ estudiante, onSave, onCancel }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (estudiante) {
      setForm({
        nombre_completo: estudiante.nombre_completo || '',
        matricula: estudiante.matricula || '',
        carrera: estudiante.carrera || '',
        correo: estudiante.correo || '',
      });
    } else {
      setForm(initialForm);
    }
    setErrors({});
  }, [estudiante]);

  const validate = () => {
    const newErrors = {};
    if (!form.nombre_completo.trim()) newErrors.nombre_completo = 'El nombre es requerido';
    if (!form.matricula.trim()) newErrors.matricula = 'La matrícula es requerida';
    if (!form.carrera.trim()) newErrors.carrera = 'La carrera es requerida';
    if (!form.correo.trim()) {
      newErrors.correo = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) {
      newErrors.correo = 'El correo no es válido';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSave(form);
    setForm(initialForm);
    setErrors({});
  };

  const isEditing = Boolean(estudiante);

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2 className="form-title">{isEditing ? 'Editar Estudiante' : 'Nuevo Estudiante'}</h2>

      <div className="form-group">
        <label htmlFor="nombre_completo">Nombre completo</label>
        <input
          id="nombre_completo"
          type="text"
          name="nombre_completo"
          value={form.nombre_completo}
          onChange={handleChange}
          placeholder="Nombre del estudiante"
          className={errors.nombre_completo ? 'input-error' : ''}
        />
        {errors.nombre_completo && <span className="error-msg">{errors.nombre_completo}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="matricula">Matrícula</label>
        <input
          id="matricula"
          type="text"
          name="matricula"
          value={form.matricula}
          onChange={handleChange}
          placeholder="Matrícula del estudiante"
          className={errors.matricula ? 'input-error' : ''}
        />
        {errors.matricula && <span className="error-msg">{errors.matricula}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="carrera">Carrera</label>
        <input
          id="carrera"
          type="text"
          name="carrera"
          value={form.carrera}
          onChange={handleChange}
          placeholder="Carrera del estudiante"
          className={errors.carrera ? 'input-error' : ''}
        />
        {errors.carrera && <span className="error-msg">{errors.carrera}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="correo">Correo electrónico</label>
        <input
          id="correo"
          type="email"
          name="correo"
          value={form.correo}
          onChange={handleChange}
          placeholder="correo@ejemplo.com"
          className={errors.correo ? 'input-error' : ''}
        />
        {errors.correo && <span className="error-msg">{errors.correo}</span>}
      </div>

      <div className="button-group">
        <button type="submit" className="btn-submit">
          {isEditing ? 'Actualizar' : 'Crear'} Estudiante
        </button>
        {isEditing && (
          <button type="button" onClick={onCancel} className="btn-cancel">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
