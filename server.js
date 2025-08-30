import 'dotenv/config'
import express 	from "express";
import cors 	from "cors";	
import path     from 'path';

import AlumnosController    from "./controllers/alumnos-controller.js"
import CursosController     from "./controllers/cursos-controller.js"

const app  = express();
const port = process.env.PORT ?? 3000;

app.use(cors());      
app.use(express.json()); 
let cwd = process.cwd();    
app.use('/static', express.static(path.join(cwd, 'uploads')));
app.use("/api/alumnos", AlumnosController);
app.use("/api/cursos" , CursosController);

app.listen(port, () => {	
    console.log("server Controllers/Services/Repositories");
    console.log(`Listening on http://localhost:${port}`)
})
  