<template>
  <v-container class="fill-height pa-0" fluid>
    <v-row class="fill-height" justify="center" align="center">
      <v-col cols="12" sm="8" md="6">
        <!-- Carte d'édition de service -->
        <v-card class="pa-6 rounded-xl elevation-10" color="white">
          <v-card-title class="headline text-center font-weight-bold mb-4">
            Éditer le Service
          </v-card-title>

          <!-- Formulaire d'édition de service -->
          <v-form @submit.prevent="updateService">
            <v-text-field
              v-model="title"
              label="Titre"
              type="text"
              required
              outlined
              dense
              prepend-inner-icon="mdi-pencil"
              color="primary"
              background-color="grey lighten-5"
              class="rounded-lg"
            ></v-text-field>

            <v-textarea
              v-model="description"
              label="Description"
              required
              outlined
              dense
              prepend-inner-icon="mdi-text"
              color="primary"
              background-color="grey lighten-5"
              class="rounded-lg"
            ></v-textarea>

            <!-- Bouton de mise à jour -->
            <v-btn
              color="primary"
              type="submit"
              block
              large
              class="mt-4 rounded-lg"
              :loading="isLoading"
            >
              Mettre à jour
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from "axios";
import { useRouter, useRoute } from "vue-router";
import { ref, onMounted } from "vue";

export default {
  setup() {
    const router = useRouter();
    const route = useRoute();
    const title = ref("");
    const description = ref("");
    const isLoading = ref(false);

    const fetchService = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/services/${route.params.id}`);
        title.value = response.data.title;
        description.value = response.data.description;
      } catch (error) {
        console.error("Erreur lors de la récupération du service :", error);
      }
    };

    const updateService = async () => {
      isLoading.value = true;
      try {
        await axios.put(`http://localhost:3000/api/services/${route.params.id}`, {
          title: title.value,
          description: description.value
        });
        router.push("/admin/dashboard");
      } catch (error) {
        console.error("Erreur lors de la mise à jour du service :", error);
      } finally {
        isLoading.value = false;
      }
    };

    onMounted(() => {
      fetchService();
    });

    return {
      title,
      description,
      isLoading,
      updateService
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
.v-text-field, .v-textarea {
  margin-bottom: 12px;
}

/* Bouton de soumission */
.v-btn.primary {
  background-color: #0c5298; /* Bleu foncé */
  color: white;
  transition: transform 0.3s ease;
}

.v-btn.primary:hover {
  transform: scale(1.05);
}

/* Ensure the form card is centered */
.fill-height {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}
</style>