import AlumnosRepository from './../repositories/alumnos-repository.js';

export default class AlumnosService {
  constructor() {
    this.AlumnosRepository = new AlumnosRepository();
  }

  getAllAsync = async () => {
    return await this.AlumnosRepository.getAllAsync();
  }

  getByIdAsync = async (id) => {
    return await this.AlumnosRepository.getByIdAsync(id);
  }

  createAsync = async (entity) => {
    return await this.AlumnosRepository.createAsync(entity);
  }

  updateAsync = async (entity) => {
    return await this.AlumnosRepository.updateAsync(entity);
  }

  deleteByIdAsync = async (id) => {
    return await this.AlumnosRepository.deleteByIdAsync(id);
  }
}
