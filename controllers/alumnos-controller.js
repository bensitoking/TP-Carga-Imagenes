import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import AlumnosService from './../services/alumnos-service.js';
import multer from 'multer';
import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';

const router = Router();
const currentService = new AlumnosService();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, 
  fileFilter: (req, file, cb) => {
    if (!file.mimetype?.startsWith('image/')) {
      return cb(new Error('Solo se permiten archivos de imagenes.'), false);
    }
    cb(null, true);
  }
});

router.post('/:id/photo', upload.single('image'), async (req, res) => {
  const id = req.params.id;

  try {
    const alumno = await currentService.getByIdAsync(id);
    if (!alumno) {
      return res.status(StatusCodes.NOT_FOUND).send(`No se encontró el alumno (id:${id}).`);
    }

    if (!req.file) {
      return res.status(StatusCodes.BAD_REQUEST).send('No se recibió el archivo. Usa el campo "image".');
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    const original = req.file.originalname || `photo${ext}`;
    const paddedId = id.padStart(6, '0'); 
    const timestamp = Date.now();
    const uniqueName = `${paddedId}-${timestamp}-${original}`;

    const dir = path.join(process.cwd(), 'uploads', 'alumnos');
    const finalPath = path.join(dir, uniqueName);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(finalPath, req.file.buffer);

    const publicUrl = `/static/alumnos/${uniqueName}`;
    alumno.imagen = publicUrl;
    const rowsAffected = await currentService.updateAsync(alumno);

    if (rowsAffected && rowsAffected !== 0) {
      return res.status(StatusCodes.CREATED).json({ id, filename: uniqueName, url: publicUrl });
    } else {
      await fs.rm(finalPath, { force: true });
      return res.status(StatusCodes.NOT_FOUND).send(`No se pudo actualizar el alumno (id:${id}).`);
    }
  } catch (err) {
    console.error(err);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error al subir la imagen.');
  }
});

export default router;
