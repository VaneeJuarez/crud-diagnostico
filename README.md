# 📚 CRUD de Estudiantes

## 📋 Descripción

Sistema completo de gestión de estudiantes que permite crear, leer, actualizar y eliminar registros de estudiantes. La aplicación cuenta con una interfaz web moderna en React y un servidor backend robusto en Node.js con Express, conectado a una base de datos MySQL.

---

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express** - Framework web para servidores
- **MySQL2** - Driver para conexión a MySQL
- **CORS** - Habilitación de peticiones entre dominios
- **Nodemon** - Recarga automática en desarrollo

### Frontend
- **React 18** - Biblioteca para interfaces de usuario
- **Axios** - Cliente HTTP para peticiones
- **CSS3** - Estilos personalizados
- **ES6+** - Características modernas de JavaScript

### Base de Datos
- **MySQL** - Sistema de gestión de base de datos relacional

---

## ✨ Funcionalidades

### Operaciones CRUD Completas
- ✅ **Crear** nuevos estudiantes
- ✅ **Leer** listar todos los estudiantes
- ✅ **Actualizar** información de estudiantes
- ✅ **Eliminar** estudiantes del sistema

---

## 🚀 Instrucciones para Ejecutar

### Requisitos Previos
- **Node.js** v14+ (descargar desde [nodejs.org](https://nodejs.org))
- **MySQL** instalado y ejecutándose
- **npm** (incluido con Node.js)

### 1️⃣ Configurar la Base de Datos

```sql
CREATE DATABASE estudiantes;

USE estudiantes;

CREATE TABLE estudiantes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre_completo VARCHAR(100) NOT NULL,
  matricula VARCHAR(20) NOT NULL UNIQUE,
  carrera VARCHAR(100) NOT NULL,
  correo VARCHAR(100) NOT NULL UNIQUE
);

```

### 2️⃣ Instalación y Ejecución del Backend

```bash
# Navegar a la carpeta del backend
cd backend

# Instalar dependencias
npm install

# Crear archivo .env 
# Edita con tus credenciales de MySQL:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=tu_contraseña
# DB_NAME=estudiantes
# PORT=5000

# Iniciar el servidor
npm start
```

**El backend estará disponible en:** `http://localhost:5000`

### 3️⃣ Instalación y Ejecución del Frontend

```bash
# Navegar a la carpeta del frontend
cd frontend

# Instalar dependencias
npm install

# Iniciar la aplicación
npm start
```

**La aplicación se abrirá en:** `http://localhost:3000`

---

## 📸 Evidencias y Capturas de Pantalla

### Interfaz de la Aplicación
- Formulario en la parte superior para crear/editar estudiantes
![alt text](image-1.png)
- Tabla con todos los estudiantes registrados
![alt text](image-2.png)
- Botones de acción (Editar, Eliminar) para cada estudiante
![alt text](image-3.png)
- Diseño responsivo y amigable

### Funcionalidad
1. **Crear:** Completa el formulario y presiona "Crear Estudiante"
2. **Leer:** Los estudiantes aparecen automáticamente en la tabla
![alt text](image-4.png)
3. **Actualizar:** Haz clic en "Editar", modifica los datos y presiona "Actualizar"
![alt text](image-5.png)
![alt text](image-6.png)
4. **Eliminar:** Haz clic en "Eliminar" y confirma la acción
![alt text](image-7.png)
![alt text](image-8.png)

---

## 🤖 Uso de IA

### ¿Se utilizó IA en este proyecto?
**Sí**, se utilizó para:

- ✅ **Generación de código** - Estructura de archivos, configuración del servidor y componentes React
- ✅ **Documentación** - Creación de este README y otros archivos de documentación
- ✅ **Validación** - Revisión de lógica y mejores prácticas
- ✅ **Estilos CSS** - Diseño responsivo y atractivo
- ✅ **Manejo de errores** - Implementación de validaciones y gestión de excepciones


