// src/ErrorRepository.js
export default class ErrorRepository {
  constructor() {
    this.errors = new Map();
  }

  /**
   * Добавляет ошибку в репозиторий
   * @param {number} code
   * @param {string} message
   */
  addError(code, message) {
    this.errors.set(code, message);
  }

  /**
   * Переводит код ошибки в текстовое описание
   * @param {number} code
   * @returns {string}
   */
  translate(code) {
    if (this.errors.has(code)) {
      return this.errors.get(code);
    }
    return "Unknown error";
  }
}
