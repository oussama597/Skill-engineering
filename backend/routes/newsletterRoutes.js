// routes/newsletterRoutes.js
import { Router } from 'express';
const router = Router();
import { subscribe, getSubscribers, deleteNewsletter } from '../controllers/newsletterController.js';

router.post('/', subscribe);
router.get('/', getSubscribers);
router.delete('/:id', deleteNewsletter);

export default router;