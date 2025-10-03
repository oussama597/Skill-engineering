import { Router } from 'express';
const router = Router();
import { findOne } from '../models/Admin.js'; // Assure-toi que ce modèle existe

// Route de connexion
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await findOne({ email });

    if (!user) {
        return res.status(400).json({ msg: 'Utilisateur non trouvé' });
    }

    if (password !== user.password) {
        return res.status(400).json({ msg: 'Mot de passe incorrect' });
    }

    req.session.userId = user._id;
    res.json({ msg: 'Connexion réussie' });
});

export default router;