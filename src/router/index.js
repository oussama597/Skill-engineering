import { createRouter, createWebHistory } from 'vue-router';
// Importez vos vues avec des chemins relatifs
import Home from '../views/Home.vue';
import Services from '../views/Services.vue';
import About from '../views/About.vue';
import Contact from '../views/Contact.vue';
// les routes imbriquees 
// import ServicesDetails from '../components/Services/ServicesDetails.vue';
// les routes pour le tableau de bord
import Dashboard from '../views/Dashboard.vue'; // Utilise @ pour alias src
import Login from '../views/Login.vue'; // Ajoute la nouvelle route
import Add from '../views/Add.vue';
import EditService from '../views/editService.vue';

// Définissez vos routes
const routes = [
  { path: '/', component: Home },
  { path: '/services', name: 'Services', component: Services },
  { path: '/about', name: 'About', component: About },
  { path: '/contact', name: 'Contact', component: Contact },
  // { path: '/services', component: ServicesDetails },
  // les routes pour le tableau de bord
  { path: '/admin/login', component: Login }, // Ajoute la nouvelle route 
  {
    path: '/admin/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }, // Ajoute un marqueur pour les routes protégées
  },
  { path: '/add-service', component: Add }, // Nouvelle route
  { path: '/edit-service/:id', component: EditService }, // Nouvelle route
];

// Créez et exportez le routeur
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;