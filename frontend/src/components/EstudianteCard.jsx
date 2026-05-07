import React from 'react';

export default function EstudianteCard({ estudiante, onEdit, onDelete }) {
  return (
    <tr>
      <td>{estudiante.id}</td>
      <td>{estudiante.nombre_completo}</td>
      <td>{estudiante.matricula}</td>
      <td>{estudiante.carrera}</td>
      <td>{estudiante.correo}</td>
      <td className="actions">
        <button onClick={() => onEdit(estudiante)} className="btn-edit">
          Editar
        </button>
        <button onClick={() => onDelete(estudiante.id)} className="btn-delete">
          Eliminar
        </button>
      </td>
    </tr>
  );
}
