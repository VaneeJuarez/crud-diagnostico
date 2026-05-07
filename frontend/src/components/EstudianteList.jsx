import React from 'react';
import EstudianteCard from './EstudianteCard';

export default function EstudianteList({ estudiantes, loading, onEdit, onDelete }) {
  if (loading) {
    return <p className="status-msg">Cargando estudiantes...</p>;
  }

  return (
    <div className="table-container">
      <h2 className="section-title">Estudiantes registrados ({estudiantes.length})</h2>
      {estudiantes.length === 0 ? (
        <p className="status-msg">No hay estudiantes registrados</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre completo</th>
              <th>Matrícula</th>
              <th>Carrera</th>
              <th>Correo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {estudiantes.map((estudiante) => (
              <EstudianteCard
                key={estudiante.id}
                estudiante={estudiante}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
