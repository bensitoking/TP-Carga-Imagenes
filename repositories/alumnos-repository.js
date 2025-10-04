import { Pool } from 'pg';
import config from './../configs/db-config.js';

export default class AlumnosRepository {
  constructor() {
    this.DBPool = new Pool(config);
  }

  getDBPool = () => {
    return this.DBPool;
  }

  getAllAsync = async () => {
    try {
      const sql = `SELECT * FROM alumnos ORDER BY id`;
      const result = await this.getDBPool().query(sql);
      return result.rows;
    } catch (error) {
      console.error(error);
    }
  }

  getByIdAsync = async (id) => {
    try {
      const sql = `SELECT * FROM alumnos WHERE id=$1`;
      const values = [id];
      const result = await this.getDBPool().query(sql, values);
      return result.rows[0];
    } catch (error) {
      console.error(error);
    }
  }

  createAsync = async (entity) => {
    try {
      const sql = `INSERT INTO alumnos (nombre, apellido, fecha_nacimiento, imagen) 
                   VALUES ($1, $2, $3, $4) RETURNING id`;
      const values = [entity.nombre, entity.apellido, entity.fecha_nacimiento, entity.imagen];
      const result = await this.getDBPool().query(sql, values);
      return result.rows[0].id;
    } catch (error) {
      console.error(error);
    }
  }

  updateAsync = async (entity) => {
    try {
      const sql = `UPDATE alumnos SET nombre=$2, apellido=$3, fecha_nacimiento=$4, imagen=$5 
                   WHERE id=$1`;
      const values = [entity.id, entity.nombre, entity.apellido, entity.fecha_nacimiento, entity.imagen];
      const result = await this.getDBPool().query(sql, values);
      return result.rowCount;
    } catch (error) {
      console.error(error);
    }
  }

  deleteByIdAsync = async (id) => {
    try {
      const sql = `DELETE FROM alumnos WHERE id=$1`;
      const values = [id];
      const result = await this.getDBPool().query(sql, values);
      return result.rowCount;
    } catch (error) {
      console.error(error);
    }
  }
}
