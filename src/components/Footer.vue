<template>
  <footer id="footer" class="footer dark-background">
    <div class="container footer-top">
      <div class="row gy-4">
        <div class="col-lg-4 col-md-6 footer-about">
          <router-link to="/" class="logo d-flex align-items-center">
            <span class="sitename">Skill Engineering</span>
          </router-link>
          <div class="footer-contact pt-3">
            <p><strong>Adresse :</strong></p>
            <p>229 rue Saint Honoré, 75001, Paris, France</p>
            <p class="mt-3"><strong>Phone:</strong> <span>+33 666175007</span></p>
            <p><strong>Email :</strong> <span>info@example.com</span></p>
          </div>
          <div class="social-links d-flex mt-4">
            <a href="#"><i class="bi bi-twitter-x"></i></a>
            <a href="#"><i class="bi bi-linkedin"></i></a>
          </div>
        </div>

        <div class="col-lg-2 col-md-3 footer-links">
          <h4>Liens utiles</h4>
          <ul>
            <li><router-link to="/" class="nav-link">Acceuil</router-link></li>
            <li><router-link to="/services" class="nav-link">Services</router-link></li>
            <li><router-link to="/about" class="nav-link">A propos</router-link></li>
            <li><router-link to="/contact" class="nav-link">Contact</router-link></li>
          </ul>
        </div>

        <div class="col-lg-2 col-md-3 footer-links">
          <h4>Nos Services</h4>
          <ul>
            <li><a href="#">Application software</a></li>
            <li><a href="#">Cyber security</a></li>
            <li><a href="#">Data Management</a></li>
            <li><a href="#">Project Management</a></li>
            
            
          </ul>
        </div>

        <!-- Formulaire de Newsletter -->
        <div class="col-lg-4 col-md-12 footer-newsletter">
          <h4>Notre Newsletter</h4>
          <p>Abonnez-vous à notre newsletter et recevez les dernières nouveautés sur nos produits et services !</p>
          <form @submit.prevent="subscribe">
            <div class="newsletter-form">
              <input type="email" v-model="email" placeholder="Enter your email" required />
              <input type="submit" value="Subscribe" />
            </div>
            <div v-if="loading">Loading...</div>
            <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
            <div v-if="successMessage" class="sent-message">{{ successMessage }}</div>
          </form>
        </div>
      </div>
    </div>

    <div class="container copyright text-center mt-4">
      <p> © <span>Copyright</span> <strong class="px-1 sitename">Skill Engineering</strong> <span>All Rights Reserved</span></p>
    </div>
  </footer>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      email: "",
      loading: false,
      errorMessage: "",
      successMessage: "",
    };
  },
  methods: {
    async subscribe() {
      this.loading = true;
      this.errorMessage = "";
      this.successMessage = "";

      try {
        await axios.post("http://localhost:3000/api/newsletters/", { email: this.email }); // Ensure this path matches the one defined in server.js
        this.successMessage = "Votre demande d'abonnement a bien été envoyée. Merci !";
        this.email = "";
      } catch (error) {
        this.errorMessage = "Subscription failed. Please try again.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>