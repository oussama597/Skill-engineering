// src/plugins/vuetify.js
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import '@mdi/font/css/materialdesignicons.css'; // Assure-toi d'avoir installé @mdi/font

export default createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi', // 'mdi' || 'mdiSvg' || 'md' || 'fa' || 'fa4'
  },
  theme: {
    themes: {
      light: {
        colors: {
          primary: '#673ab7', // Violet
          secondary: '#3f51b5', // Bleu
          accent: '#ff9800', // Orange
          error: '#f44336', // Rouge
          success: '#4caf50', // Vert
          warning: '#ff9800', // Orange
        },
      },
    },
  },
});