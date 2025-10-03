import { body, validationResult } from 'express-validator';
import Form from '../models/Form.js'; // Assurez-vous que le modèle est bien importé

export const submitForm = [
  // Validation des champs
  body('name').notEmpty().withMessage('Le nom est requis.').isString().withMessage('Le nom doit être une chaîne de caractères.'),
  body('email').notEmpty().withMessage('L\'email est requis.').isEmail().withMessage('Veuillez fournir une adresse email valide.'),
  body('subject').notEmpty().withMessage('Le sujet est requis.').isString().withMessage('Le sujet doit être une chaîne de caractères.'),
  body('message').notEmpty().withMessage('Le message est requis.').isString().withMessage('Le message doit être une chaîne de caractères.'),

  // Traitement de la soumission du formulaire
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const form = new Form(req.body);
      await form.save(); // Enregistrement dans la base de données
      res.status(201).json({ message: 'Formulaire soumis avec succès' });
    } catch (error) {
      console.error('Erreur lors de la soumission du formulaire:', error);
      res.status(500).json({ error: 'Erreur lors de la soumission du formulaire' });
    }
  }
];

export const getMessages = async (req, res) => {
  try {
    const messages = await Form.find();
    res.json(messages);
  } catch (error) {
    console.error('Erreur lors de la récupération des messages:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const deleteForm = async (req, res) => {
  const { id } = req.params;

  try {
    await Form.findByIdAndDelete(id);
    res.status(200).json({ message: 'Message supprimé avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression du message:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression du message' });
  }
}