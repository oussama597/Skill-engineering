<template>
  <v-container class="fill-height pa-0" fluid>
    <v-row class="fill-height" justify="center" align="center">
      <v-col cols="12" sm="8" md="4">
        <!-- Carte de connexion -->
        <v-card class="pa-6 rounded-xl elevation-10" color="white">
          <v-card-title class="headline text-center font-weight-bold mb-4">
            Se connecter
          </v-card-title>

          <!-- Formulaire de connexion -->
          <v-form @submit.prevent="login">
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              required
              outlined
              dense
              prepend-inner-icon="mdi-email"
              color="primary"
              background-color="grey lighten-5"
              class="rounded-lg"
            ></v-text-field>

            <v-text-field
              v-model="password"
              label="Mot de passe"
              type="password"
              required
              outlined
              dense
              prepend-inner-icon="mdi-lock"
              color="primary"
              background-color="grey lighten-5"
              class="rounded-lg"
            ></v-text-field>

            <!-- Bouton de connexion -->
            <v-btn
              color="primary"
              type="submit"
              block
              large
              class="mt-4 rounded-lg"
              :loading="isLoading"
            >
              Se connecter
            </v-btn>
          </v-form>

          <!-- Lien vers la page d'inscription ou de réinitialisation -->
         
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from 'axios';
import { useRouter } from 'vue-router';
import { ref } from 'vue';

export default {
  setup() {
    const router = useRouter();
    const email = ref('');
    const password = ref('');
    const isLoading = ref(false);

    const login = async () => {
      isLoading.value = true;
      try {
        const response = await axios.post('http://localhost:3000/api/auth/login', {
          email: email.value,
          password: password.value
        });

        alert(response.data.msg);
        localStorage.setItem('user', JSON.stringify(response.data));
        router.push('/admin/dashboard');
      } catch (error) {
        console.error(error);
        alert(error.response?.data?.msg || "Erreur lors de la connexion");
      } finally {
        isLoading.value = false;
      }
    };

    return {
      email,
      password,
      isLoading,
      login
    };
  }
};
</script>

<style scoped>
/* Thème global */
.v-application {
  background: #f5f7fa; /* Arrière-plan gris clair */
}

/* Titre principal */
.headline {
  font-size: 1.8rem;
  font-weight: 700;
  color: #2c3e50; /* Bleu foncé */
}

/* Carte principale */
.v-card {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.v-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}

/* Champs de saisie */
.v-text-field {
  margin-bottom: 12px;
}

/* Bouton de connexion */
.v-btn.primary {
  background-color: #0c5298; /* Bleu foncé */
  color: white;
  transition: transform 0.3s ease;
}

.v-btn.primary:hover {
  transform: scale(1.05);
}

/* Lien "Mot de passe oublié" */
.text-accent {
  color: #1abc9c; /* Turquoise */
  font-weight: 500;
  transition: color 0.3s ease;
}

.text-accent:hover {
  color: #16a085; /* Turquoise plus foncé */
}

/* Ensure the login card is centered */
.fill-height {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}
</style>