<template>
  <main class="main">
    <!-- Page Title -->
    <div class="page-title accent-background">
      <div class="container d-lg-flex justify-content-between align-items-center">
        <h1 class="mb-2 mb-lg-0">{{ selectedService?.title || "Services" }}</h1>
        <nav class="breadcrumbs">
          <ol>
            <li><router-link to="/">Accueil</router-link></li>
            <li class="current">Services</li>
          </ol>
        </nav>
      </div>
    </div>
    <!-- End Page Title -->

    <!-- Service Details Section -->
    <section id="service-details" class="service-details section">
      <div class="container">
        <div class="row gy-4">
          <div class="col-lg-4" data-aos="fade-up" data-aos-delay="100">
            <div class="services-list">
              <a v-for="s in services" :key="s._id" href="#" @click.prevent="selectService(s)" :class="{ active: s._id === selectedService?._id }">
                {{ s.title }}
              </a>
            </div>
            <h4>{{ selectedService?.title }}</h4>
            <p v-html="selectedService?.description"></p>
          </div>
          <div class="col-lg-8" data-aos="fade-up" data-aos-delay="200">
            <img :src="selectedService?.imageUrl || 'assets/img/services.jpg'" alt="" class="img-fluid services-img">
            <h3>{{ selectedService?.title }}</h3>
            <ul>
              <li><i class="bi bi-check-circle"></i> <span>Qualité supérieure assurée.</span></li>
              <li><i class="bi bi-check-circle"></i> <span>Experts certifiés.</span></li>
              <li><i class="bi bi-check-circle"></i> <span>Service personnalisé.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    <!-- /Service Details Section -->
  </main>
</template>

<script>
import axios from "axios";
import { ref, onMounted } from "vue";

export default {
  setup() {
    const services = ref([]);
    const selectedService = ref(null);

    const fetchServices = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/services");
        services.value = response.data;
        if (services.value.length > 0) {
          selectedService.value = services.value[0]; // Sélectionner le premier service par défaut
        }
      } catch (error) {
        console.error("Erreur lors du chargement des services :", error);
      }
    };

    const selectService = (service) => {
      selectedService.value = service;
    };

    onMounted(() => {
      fetchServices();
    });

    return {
      services,
      selectedService,
      selectService
    };
  }
};
</script>
<style scoped>
.services-list a {
  display: block;
  padding: 12px 16px;
  margin: 8px 0;
  text-decoration: none;
  color: #262525; /* Couleur du texte */
  border-left: 4px solid transparent; /* Bordure gauche transparente par défaut */
  background-color: #f0faf0; /* Fond vert très clair */
  border-radius: 4px; /* Coins arrondis */
  transition: all 0.3s ease; /* Animation fluide pour tous les effets */
  font-weight: 500; /* Texte en gras */
}

.services-list a:hover {
  border-left-color: #28a745; /* Bordure gauche verte au survol */
  background-color: #e2f3e2; /* Fond vert clair au survol */
  transform: translateX(8px); /* Décalage léger vers la droite */
}

.services-list a.active {
  border-left-color: #28a745; /* Bordure gauche verte pour le service sélectionné */
  background-color: #e2f3e2; /* Fond vert clair pour le service sélectionné */
  font-weight: 600; /* Texte plus gras pour le service sélectionné */
}
</style>