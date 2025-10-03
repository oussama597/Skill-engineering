// server.js
import express, { json } from 'express';

import { connect } from 'mongoose'; // Assurez-vous d'importer mongoose
import { config } from 'dotenv';
config(); // Charge les variables d'environnement à partir du fichier .env
import session from 'express-session'; // Importez le package express-session ici
import cors from 'cors'; // Importez le package CORS

const app = express(); // Créez une instance d'Express
const port = process.env.PORT || 3000; // Utilise le port défini dans .env ou 3000 par défaut

import authRoutes from './routes/authRoutes.js'; // Assurez-vous que ce chemin est correct
import formRoutes from './routes/formRoutes.js'; // Assurez-vous que ce chemin est correct
import adminRoutes from './routes/adminRoutes.js'; // Importe les routes protégées
import newsletterRoutes from './routes/newsletterRoutes.js'; // Importe les routes de la newsletter
import serviceRoutes from './routes/serviceRoutes.js';

app.use(cors()); // Utilisez CORS pour permettre les requêtes cross-origin
app.use(json()); // Middleware pour analyser les requêtes JSON
app.use(session({
    secret: 'skill',
    resave: false,
    saveUninitialized: false,
}));

// Routes
app.use('/api/contact', formRoutes); // Les routes définies dans formRoutes.js seront accessibles sous /api/contact/
app.use('/api/auth', authRoutes); // Assurez-vous que cette ligne est présente
app.use('/api/admin', adminRoutes);  // Vérifiez bien cette ligne !
app.use('/api/newsletters', newsletterRoutes); // Assurez-vous que cette ligne est présente
app.use('/api/services', serviceRoutes);
// Connexion à MongoDB
connect(process.env.MONGODB_URI)
    .then(() => console.log('Connecté à MongoDB'))
    .catch(err => console.error('Erreur de connexion à MongoDB:', err));

// Démarrage du serveur
app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});