// utils/validator.js
import { body, validationResult } from 'express-validator.js';

const validateForm = [
  body('name').notEmpty().withMessage('Le nom est requis.'),
  body('email').isEmail().withMessage('Veuillez fournir une adresse email valide.'),
  // Ajoutez d'autres validations selon vos besoins
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

export default { validateForm };

