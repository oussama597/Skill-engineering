import { Router } from 'express';
const router = Router();
import { findById } from '../models/Admin.js';

// Route pour récupérer les infos du dashboard
router.get('/admin/dashboard', async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({ msg: 'Non autorisé, veuillez vous connecter.' });
        }

        const user = await findById(req.session.userId);
        res.json(user);
    } catch (error) {
        res.status(500).json({ msg: 'Erreur lors de la récupération du dashboard.' });
    }
});

export default router;