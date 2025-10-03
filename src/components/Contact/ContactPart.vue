<template>
  <main class="main">
    <!-- Page Title -->
    <div class="page-title accent-background">
      <div class="container d-lg-flex justify-content-between align-items-center">
        <h1 class="mb-2 mb-lg-0">Contact</h1>
        <nav class="breadcrumbs">
          <ol>
            <li><router-link to="/">Accueil</router-link></li>
            <li class="current">Contact</li>
          </ol>
        </nav>
      </div>
    </div>

    <!-- Contact Section -->
    <section id="contact" class="contact section">
      <div class="mb-5">
        <iframe
          style="width: 100%; height: 400px;"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12097.433213460943!2d10.860969055275623!3d33.881506641582924!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb89d1fe6bc499443!2sBP+N%C2%B0+474%2C+Bvld+De+l'environnement%2C+Houmt+Souk+4180!5e0!3m2!1smk!2sbg!4v1539943755621"
          frameborder="0"
        ></iframe>
      </div>

      <div class="container">
        <div class="row gy-5 gx-lg-5">
          <div class="col-lg-4">
            <div class="info">
              <h3>Contactez-nous</h3>
              <p>Nous sommes là pour vous aider avec vos projets.</p>
              <div class="info-item d-flex">
                <i class="bi bi-geo-alt flex-shrink-0"></i>
                <div>
                  <h4>Location:</h4>
                  <p>
                    Adresse :229 rue Saint Honoré, 75001, Paris, France
                  </p>
                </div>
              </div>
              <div class="info-item d-flex">
                <i class="bi bi-envelope flex-shrink-0"></i>
                <div>
                  <h4>Email:</h4>
                  <p>Atefmessadaa@yahoo.com</p>
                </div>
              </div>
              <div class="info-item d-flex">
                <i class="bi bi-phone flex-shrink-0"></i>
                <div>
                  <h4>Call:</h4>
                  <p>+33 666175007</p>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-8">
            <form @submit.prevent="submitForm">
              <div class="row">
                <div class="col-md-6 form-group">
                  <input
                    v-model="formData.name"
                    type="text"
                    class="form-control"
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div class="col-md-6 form-group mt-3 mt-md-0">
                  <input
                    v-model="formData.email"
                    type="email"
                    class="form-control"
                    placeholder="Your Email"
                    required
                  />
                </div>
              </div>
              <div class="form-group mt-3">
                <input
                  v-model="formData.subject"
                  type="text"
                  class="form-control"
                  placeholder="Subject"
                  required
                />
              </div>
              <div class="form-group mt-3">
                <textarea
                  v-model="formData.message"
                  class="form-control"
                  placeholder="Message"
                  required
                ></textarea>
              </div>
              <div class="text-center">
                <button type="submit" class="btn btn-primary" :disabled="isLoading">
                  Envoyer
                </button>
              </div>
            </form>
            <div v-if="successMessage" class="alert alert-success mt-3">{{ successMessage }}</div>
            <div v-if="errorMessage" class="alert alert-danger mt-3">{{ errorMessage }}</div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      formData: {
        name: '',
        email: '',
        subject: '',
        message: ''
      },
      successMessage: '',
      errorMessage: '',
      isLoading: false
    }
  },
  methods: {
    async submitForm() {
      this.isLoading = true;
      try {
        const response = await axios.post('http://localhost:3000/api/contact/', this.formData);
        this.successMessage = response.data.message;
        this.errorMessage = '';
        // Réinitialiser le formulaire
        this.formData = { name: '', email: '', subject: '', message: '' };
      } catch (error) {
        this.errorMessage = error.response?.data?.errors?.map(err => err.msg).join(', ') || 'Erreur lors de l’envoi.';
        this.successMessage = '';
      } finally {
        this.isLoading = false;
      }
    }
  }
}
</script>

