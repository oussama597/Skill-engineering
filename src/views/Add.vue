<template>
  <v-container class="fill-height pa-0" fluid>
    <v-row class="fill-height" justify="center" align="center">
      <v-col cols="12" sm="8" md="6">
        <!-- Carte d'ajout de service -->
        <v-card class="pa-6 rounded-xl elevation-10" color="white">
          <v-card-title class="headline text-center font-weight-bold mb-4">
            Ajouter un Service
          </v-card-title>

          <!-- Formulaire d'ajout de service -->
          <v-form @submit.prevent="addService">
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

            <!-- Bouton d'ajout -->
            <v-btn
              color="primary"
              type="submit"
              block
              large
              class="mt-4 rounded-lg"
              :loading="isLoading"
            >
              Ajouter
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from "axios";
import { useRouter } from "vue-router";
import { ref } from "vue";

export default {
  setup() {
    const router = useRouter();
    const title = ref("");
    const description = ref("");
    const isLoading = ref(false);

    const addService = async () => {
      isLoading.value = true;
      try {
        const response = await axios.post("http://localhost:3000/api/services", {
          title: title.value,
          description: description.value
        });
        console.log("Service ajouté :", response.data);
        router.push("/admin/dashboard");
      } catch (error) {
        console.error("Erreur lors de l'ajout du service :", error);
      } finally {
        isLoading.value = false;
      }
    };

    return {
      title,
      description,
      isLoading,
      addService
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