import 'dotenv/config';
import express from 'express';  
import cors from 'cors';       
import path from 'path';        
import AlumnosController from './controllers/alumnos-controller.js'; 
import CursosController from './controllers/cursos-controller.js';
import pool from './configs/db-config.js';


const app = express();
const port = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

let cwd = process.cwd();
app.use('/static', express.static(path.join(cwd, 'uploads')));

app.use("/api/alumnos", AlumnosController);
app.use("/api/cursos", CursosController);

pool.connect()
  .then(() => {
    console.log('Conexión a la base de datos PostgreSQL exitosa');
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('Error al conectar con la base de datos:', err);
    process.exit(1);  
  });
