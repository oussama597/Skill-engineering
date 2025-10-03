<template>
    <header id="header" class="header d-flex align-items-center sticky-top">
    <div class="container position-relative d-flex align-items-center">

        <router-link to="/" class="logo d-flex align-items-center me-auto">
            <h1 class="sitename">Skill engineering</h1><span>.</span>
        </router-link>

      <nav id="navmenu" class="navmenu">
        <ul>
          <li><router-link to ="/"><strong>Acceuil</strong></router-link></li>
          <li class="dropdown">
            <router-link to="/services" class="d-flex align-items-center">
              <span><strong>Services</strong></span>
            </router-link>
          </li>
          <li><router-link to="/About"><strong>A propos</strong></router-link></li>
          <li><router-link to="/contact"><strong>Contact</strong></router-link></li>
        </ul>
        <i class="mobile-nav-toggle d-xl-none bi bi-list"></i>
      </nav>
      <div class="header-social-links">
        <a href="#" class="twitter"><i class="bi bi-twitter-x"></i></a>
        <a href="#" class="linkedin"><i class="bi bi-linkedin"></i></a>
      </div>
    </div>

  </header>
</template>