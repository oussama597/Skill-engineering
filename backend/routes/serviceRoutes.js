import { Router } from 'express';
const router = Router();
import { createService, getServices, updateService, deleteService } from '../controllers/serviceController.js';

router.post('/', createService);
router.get('/', getServices);
router.delete('/:id', deleteService);
router.put('/:id', updateService);

export default router;