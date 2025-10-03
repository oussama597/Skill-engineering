import { createApp } from 'vue'
import App from './App.vue'
import router from './router'; 
import vuetify from './plugins/vuetify'; // Importe Vuetify
// @ts-ignore
import AOS from 'aos'; // Import AOS
import 'aos/dist/aos.css'; // Import AOS styles

createApp(App).mount('#app');
const app = createApp(App);

app.use(router);  // Utiliser Vue Router
app.use(vuetify); // Utilise Vuetify

app.mount('#app');
AOS.init({duration: 1200, easing: 'ease-in-out', once: true, });
  