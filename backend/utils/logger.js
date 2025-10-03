// utils/logger.js
import { createLogger, format as _format, transports as _transports } from 'winston';

const logger = createLogger({
  level: 'info', // Niveau de log par défaut
  format: _format.combine(
    _format.timestamp(), // Ajoute un timestamp à chaque log
    _format.printf(({ level, message, timestamp }) => {
      return `[${timestamp}] ${level}: ${message}`; // Format personnalisé pour les logs
    })
  ),
  transports: [
    new _transports.Console(), // Affiche les logs dans la console
    new _transports.File({ filename: 'error.log', level: 'error' }) // Écrit les erreurs dans un fichier
  ]
});
export default logger; // Exporte le logger

