const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const estudiantesRouter = require('./routes/estudiantes');
app.use('/api/estudiantes', estudiantesRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => 
    console.log(`Servidor corriendo en puerto ${PORT}`));