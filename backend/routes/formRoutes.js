import { Router } from 'express';
const router = Router();
import { submitForm, getMessages, deleteForm } from '../controllers/formController.js'; // Assurez-vous que ce chemin est correct

// Route GET pour /api/contact/
router.get('/', getMessages);

// Route POST pour /api/contact/
router.post('/', submitForm);

router.delete('/:id', deleteForm);

export default router;