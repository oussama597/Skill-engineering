<template>
  <main class="main">

    <!-- Page Title -->
    <div class="page-title accent-background">
      <div class="container d-lg-flex justify-content-between align-items-center">
        <h1 class="mb-2 mb-lg-0">À propos</h1>
        <nav class="breadcrumbs">
          <ol>
            <li><router-link to="/">Accueil</router-link></li>
            <li class="current">À propos</li>
          </ol>
        </nav>
      </div>
    </div><!-- End Page Title -->

    <!-- About Section -->
    <section id="about" class="about section">
      <div class="container">
        <div class="row position-relative">
          <div class="col-lg-7 about-img" data-aos-delay="200">
            <img src="../../../assets/img/about.jpg" alt="À propos de Skill Engineering">
          </div>

          <div class="col-lg-7" data-aos-delay="100">
            <h2 class="inner-title">Skill Engineering : Votre partenaire expert</h2>
            <div class="our-story">
              <h3>Notre Mission</h3>
              <p>
                Notre mission est de fournir des solutions techniques innovantes et des formations de pointe pour aider nos clients à atteindre leurs objectifs.
                Nous nous engageons à offrir des services de qualité supérieure, adaptés aux besoins uniques de chaque projet.
              </p>
              <h3>Nos Valeurs</h3>
              <ul>
                <li><i class="bi bi-check-circle"></i> <span>Innovation : Nous repoussons les limites de la technologie.</span></li>
                <li><i class="bi bi-check-circle"></i> <span>Qualité : Nous nous engageons à fournir des résultats exceptionnels.</span></li>
                <li><i class="bi bi-check-circle"></i> <span>Collaboration : Nous croyons en la force du travail d'équipe.</span></li>
                <li><i class="bi bi-check-circle"></i> <span>Engagement client : Votre succès est notre priorité.</span></li>
              </ul>
              <p>
                Nous collaborons avec des leaders de l'industrie pour des projets d'envergure internationale, et nous sommes fiers de notre réputation
                d'excellence et de fiabilité.
              </p>

             
            </div>
          </div>
        </div>
      </div>
    </section><!-- /About Section -->

    <!-- Team Section -->
    <section id="team" class="team section light-background">
      <!-- Section Title -->
      <div class="container section-title">
        <h2>Notre Équipe</h2>
        <p>Découvrez les experts passionnés qui font de Skill Engineering un leader dans son domaine.</p>
      </div><!-- End Section Title -->

      <div class="container">
        <div class="row gy-4">
          <div class="col-lg-3 col-md-6 d-flex align-items-stretch" data-aos-delay="100">
            <div class="team-member">
              <div class="member-img">
                <img src="../../../assets/img/team/team-1.jpg" class="img-fluid" alt="Walter White">
                <div class="social">
                  <a href=""><i class="bi bi-twitter-x"></i></a>
                  <a href=""><i class="bi bi-facebook"></i></a>
                  <a href=""><i class="bi bi-instagram"></i></a>
                  <a href=""><i class="bi bi-linkedin"></i></a>
                </div>
              </div>
              <div class="member-info">
                <h4>Walter White</h4>
                <span>Chief Executive Officer</span>
              </div>
            </div>
          </div><!-- End Team Member -->

          <div class="col-lg-3 col-md-6 d-flex align-items-stretch" data-aos-delay="200">
            <div class="team-member">
              <div class="member-img">
                <img src="../../../assets/img/team/team-2.jpg" class="img-fluid" alt="Sarah Jhonson">
                <div class="social">
                  <a href=""><i class="bi bi-twitter-x"></i></a>
                  <a href=""><i class="bi bi-facebook"></i></a>
                  <a href=""><i class="bi bi-instagram"></i></a>
                  <a href=""><i class="bi bi-linkedin"></i></a>
                </div>
              </div>
              <div class="member-info">
                <h4>Sarah Jhonson</h4>
                <span>Product Manager</span>
              </div>
            </div>
          </div><!-- End Team Member -->

          <div class="col-lg-3 col-md-6 d-flex align-items-stretch" data-aos-delay="300">
            <div class="team-member">
              <div class="member-img">
                <img src="../../../assets/img/team/team-3.jpg" class="img-fluid" alt="William Anderson">
                <div class="social">
                  <a href=""><i class="bi bi-twitter-x"></i></a>
                  <a href=""><i class="bi bi-facebook"></i></a>
                  <a href=""><i class="bi bi-instagram"></i></a>
                  <a href=""><i class="bi bi-linkedin"></i></a>
                </div>
              </div>
              <div class="member-info">
                <h4>William Anderson</h4>
                <span>CTO</span>
              </div>
            </div>
          </div><!-- End Team Member -->

          <div class="col-lg-3 col-md-6 d-flex align-items-stretch" data-aos-delay="400">
            <div class="team-member">
              <div class="member-img">
                <img src="../../../assets/img/team/team-4.jpg" class="img-fluid" alt="Amanda Jepson">
                <div class="social">
                  <a href=""><i class="bi bi-twitter-x"></i></a>
                  <a href=""><i class="bi bi-facebook"></i></a>
                  <a href=""><i class="bi bi-instagram"></i></a>
                  <a href=""><i class="bi bi-linkedin"></i></a>
                </div>
              </div>
              <div class="member-info">
                <h4>Amanda Jepson</h4>
                <span>Accountant</span>
              </div>
            </div>
          </div><!-- End Team Member -->
        </div>
      </div>
    </section><!-- /Team Section -->

    <!-- Skills Section -->
    <section id="skills" class="skills section">
      <!-- Section Title -->
      <div class="container section-title">
        <h2>Nos Compétences</h2>
        <p>Nous maîtrisons les technologies les plus avancées pour répondre à vos besoins.</p>
      </div><!-- End Section Title -->

      <div class="container" data-aos-delay="100">
        <div class="row skills-content skills-animation">
          <div class="col-lg-6">
            <div class="progress">
              <span class="skill"><span>Ingénierie Technique</span> <i class="val">100%</i></span>
              <div class="progress-bar-wrap">
                <div class="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div><!-- End Skills Item -->

            <div class="progress">
              <span class="skill"><span>Formation Professionnelle</span> <i class="val">90%</i></span>
              <div class="progress-bar-wrap">
                <div class="progress-bar" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div><!-- End Skills Item -->

            <div class="progress">
              <span class="skill"><span>Création Vidéo</span> <i class="val">75%</i></span>
              <div class="progress-bar-wrap">
                <div class="progress-bar" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div><!-- End Skills Item -->
          </div>

          <div class="col-lg-6">
            <div class="progress">
              <span class="skill"><span>Rédaction Technique</span> <i class="val">80%</i></span>
              <div class="progress-bar-wrap">
                <div class="progress-bar" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div><!-- End Skills Item -->

            <div class="progress">
              <span class="skill"><span>Gestion de Projet</span> <i class="val">90%</i></span>
              <div class="progress-bar-wrap">
                <div class="progress-bar" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div><!-- End Skills Item -->

            <div class="progress">
              <span class="skill"><span>Innovation Technologique</span> <i class="val">95%</i></span>
              <div class="progress-bar-wrap">
                <div class="progress-bar" role="progressbar" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div><!-- End Skills Item -->
          </div>
        </div>
      </div>
    </section><!-- /Skills Section -->

  </main>
</template>