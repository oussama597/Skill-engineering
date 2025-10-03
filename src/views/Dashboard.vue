<template>
  <v-app>
    <!-- Sidebar Navigation -->
    <v-navigation-drawer app permanent color="blue darken-3" dark>
      <v-list nav dense>
        <v-list-item link @click="navigateTo('/admin/dashboard')">
          <v-list-item-icon>
            <v-icon>mdi-view-dashboard</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Dashboard</v-list-item-title>
        </v-list-item>
        <v-list-item link @click="navigateTo('/add-service')">
          <v-list-item-icon>
            <v-icon>mdi-plus-circle</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Ajouter un Service</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main>
      <v-container fluid class="pa-6">
        <v-row>
          <v-col cols="12">
            <v-card class="pa-6 rounded-xl elevation-10" color="surface">
              <v-card-title class="headline font-weight-bold text-center">
                Tableau de bord Admin
              </v-card-title>

              <!-- Gestion des Services -->
              <v-toolbar flat>
                <v-toolbar-title><strong>Liste des Services</strong></v-toolbar-title>
              </v-toolbar>
              <v-data-table :headers="serviceHeaders" :items="services" class="elevation-3 rounded-lg">
                <template v-slot:top>
                  <thead>
                    <tr>
                      <th v-for="header in serviceHeaders" :key="header.value">
                        {{ header.text }}
                      </th>
                    </tr>
                  </thead>
                </template>
                <template v-slot:item.actions="{ item }">
                  <v-btn color="primary" small @click="editService(item)">
                    <v-icon small>mdi-pencil</v-icon>
                  </v-btn>
                  <v-btn color="error" small @click="deleteService(item._id)">
                    <v-icon small>mdi-delete</v-icon>
                  </v-btn>
                </template>
              </v-data-table>

              <!-- Gestion des Abonnés -->
              <v-toolbar flat class="mt-6">
                <v-toolbar-title><strong>Liste des Abonnés</strong></v-toolbar-title>
              </v-toolbar>
              <v-data-table :headers="newsletterHeaders" :items="newsletters" class="elevation-3 rounded-lg">
                <template v-slot:top>
                  <thead>
                    <tr>
                      <th v-for="header in newsletterHeaders" :key="header.value">
                        {{ header.text }}
                      </th>
                    </tr>
                  </thead>
                </template>
                <template v-slot:item.actions="{ item }">
                  <v-btn color="error" small @click="deleteNewsletter(item._id)">
                    <v-icon small>mdi-delete</v-icon>
                  </v-btn>
                </template>
              </v-data-table>

              <!-- Gestion des Formulaires de Contact -->
              <v-toolbar flat class="mt-6">
                <v-toolbar-title><strong>Formulaires de Contact</strong></v-toolbar-title>
              </v-toolbar>
              <v-data-table :headers="formHeaders" :items="forms" class="elevation-3 rounded-lg">
                <template v-slot:top>
                  <thead>
                    <tr>
                      <th v-for="header in formHeaders" :key="header.value">
                        {{ header.text }}
                      </th>
                    </tr>
                  </thead>
                </template>
                <template v-slot:item.actions="{ item }">
                  <v-btn color="error" small @click="deleteForm(item._id)">
                    <v-icon small>mdi-delete</v-icon>
                  </v-btn>
                </template>
              </v-data-table>

            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import axios from "axios";
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

export default {
  setup() {
    const router = useRouter();
    const user = ref(null);
    const services = ref([]);
    const newsletters = ref([]);
    const forms = ref([]);

    const serviceHeaders = [
      { text: "Titre", value: "title", align: "start", sortable: false, class: "font-weight-bold" },
      { text: "Description", value: "description", align: "start", sortable: false, class: "font-weight-bold" },
      { text: "Actions", value: "actions", align: "center", sortable: false, class: "font-weight-bold" }
    ];
    const newsletterHeaders = [
      { text: "Email", value: "email", align: "start", sortable: false, class: "font-weight-bold" },
      { text: "Actions", value: "actions", align: "center", sortable: false, class: "font-weight-bold" }
    ];
    const formHeaders = [
      { text: "Nom", value: "name", align: "start", sortable: false, class: "font-weight-bold" },
      { text: "Email", value: "email", align: "start", sortable: false, class: "font-weight-bold" },
      { text: "Sujet", value: "subject", align: "start", sortable: false, class: "font-weight-bold" },
      { text: "Message", value: "message", align: "start", sortable: false, class: "font-weight-bold" },
      { text: "Actions", value: "actions", align: "center", sortable: false, class: "font-weight-bold" }
    ];

    const getUserDashboard = async () => {
      try {
        const response = await axios.get("http://localhost:3000/admin/dashboard", { withCredentials: true });
        user.value = response.data;
      } catch (error) {
        console.error(error);
      }
    };

    const fetchServices = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/services");
        services.value = response.data;
      } catch (error) {
        console.error(error);
      }
    };

    const deleteService = async (id) => {
      if (confirm("Voulez-vous vraiment supprimer ce service ?")) {
        try {
          await axios.delete(`http://localhost:3000/api/services/${id}`);
          fetchServices();
        } catch (error) {
          console.error("Erreur de suppression :", error);
        }
      }
    };

    const editService = (item) => {
      router.push(`/edit-service/${item._id}`);
    };

    const fetchNewsletters = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/newsletters");
        newsletters.value = response.data;
      } catch (error) {
        console.error(error);
      }
    };

    const deleteNewsletter = async (id) => {
      if (confirm("Voulez-vous vraiment supprimer cet abonné ?")) {
        try {
          await axios.delete(`http://localhost:3000/api/newsletters/${id}`);
          fetchNewsletters();
        } catch (error) {
          console.error("Erreur de suppression :", error);
        }
      }
    };

    const fetchForms = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/contact");
        forms.value = response.data;
      } catch (error) {
        console.error("Erreur lors de la récupération des formulaires:", error);
      }
    };

    const deleteForm = async (id) => {
      if (confirm("Voulez-vous vraiment supprimer ce formulaire ?")) {
        try {
          await axios.delete(`http://localhost:3000/api/contact/${id}`);
          fetchForms();
        } catch (error) {
          console.error("Erreur de suppression :", error);
        }
      }
    };

    const logout = () => {
      localStorage.removeItem("authToken");
      user.value = null;
      router.push("/login");
    };

    const goToLogin = () => {
      router.push("/admin/login");
    };

    const addService = () => {
      router.push("/add-service");
    };

    const navigateTo = (path) => {
      router.push(path);
    };

    onMounted(() => {
      getUserDashboard();
      fetchServices();
      fetchNewsletters();
      fetchForms();
    });

    return {
      user,
      services,
      newsletters,
      forms,
      deleteService,
      deleteNewsletter,
      deleteForm,
      editService,
      logout,
      goToLogin,
      addService,
      navigateTo,
      serviceHeaders,
      newsletterHeaders,
      formHeaders
    };
  }
};
</script>

<style scoped>
.v-navigation-drawer {
  background-color: #1e88e5; /* Blue color for the sidebar */
}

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

.v-card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2c3e50; /* Dark blue */
}

.v-btn {
  margin: 0;
}

.v-btn:hover {
  background-color: rgba(255, 0, 0, 0.1); /* Red hover effect */
}

.v-divider {
  margin: 10px 0;
}

.v-data-table {
  background: #f5f7fa; /* Light grey background */
}

.v-data-table-header {
  background: #2c3e50; /* Dark blue header */
  color: white;
}

.v-data-table-header th {
  font-weight: 700;
}

.v-data-table__actions {
  display: flex;
  justify-content: center;
}

</style>