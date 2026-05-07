# Instrucciones de Instalación y Ejecución

## Backend (Node.js + Express)

### Instalación
```bash
cd backend
npm install
```

### Configuración
1. Copia `.env.example` a `.env`
2. Actualiza las credenciales de MySQL en el archivo `.env`

### Crear la Base de Datos
```sql
CREATE DATABASE crud_estudiantes;

USE crud_estudiantes;

CREATE TABLE estudiantes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  matricula VARCHAR(50) NOT NULL UNIQUE,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Ejecutar
```bash
npm start
```
O en desarrollo con nodemon:
```bash
npm run dev
```

El servidor estará en: `http://localhost:5000`

---

## Frontend (React)

### Instalación
```bash
cd frontend
npm install
```

### Ejecutar
```bash
npm start
```

La aplicación se abrirá en: `http://localhost:3000`

---

## Notas Importantes

⚠️ **Asegúrate de que MySQL está corriendo antes de iniciar el backend**

El frontend hace peticiones a `http://localhost:5000` - verifica que el backend está ejecutándose.
