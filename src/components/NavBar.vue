<template>
  <nav>
    <router-link to="/" class="nav-logo">POS <span>OMNI</span></router-link>

    <ul class="nav-links" :class="{ open: mobileOpen }">
      <li v-for="link in navLinks" :key="link.label">
        <!-- Internal route -->
        <router-link
          v-if="link.route"
          :to="link.route"
          @click="mobileOpen = false"
        >{{ link.label }}</router-link>
        <!-- Anchor scroll -->
        <a
          v-else
          :href="link.href"
          @click.prevent="scrollTo(link.href)"
        >{{ link.label }}</a>
      </li>
    </ul>

    <router-link to="/contact" class="nav-cta" @click="mobileOpen = false">
      Book a Demo
    </router-link>

    <button class="hamburger" @click="toggleMobile" aria-label="Toggle menu">
      <span></span><span></span><span></span>
    </button>
  </nav>
</template>

<script setup>
import { navLinks } from '../models/index.js'
import { useNavController } from '../controllers/index.js'

const { mobileOpen, toggleMobile, scrollTo } = useNavController()
</script>

<style scoped>
nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.1rem 5%;
  background: rgba(26,10,60,0.92);
  backdrop-filter: blur(12px);
}

.nav-logo {
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 800; font-size: 1.4rem; color: #fff;
  letter-spacing: -0.03em; text-decoration: none;
}
.nav-logo span { color: var(--yellow); }

.nav-links {
  display: flex; gap: 2rem; list-style: none;
}
.nav-links a {
  color: rgba(255,255,255,.75); text-decoration: none;
  font-size: .9rem; font-weight: 500; transition: color .2s;
}
.nav-links a:hover,
.nav-links a.router-link-active { color: var(--yellow); }

.nav-cta {
  background: var(--coral); color: #fff;
  border: none; border-radius: 50px; padding: .6rem 1.4rem;
  font-size: .9rem; font-weight: 700; cursor: pointer;
  transition: transform .2s, box-shadow .2s; text-decoration: none;
  font-family: 'Inter', sans-serif;
}
.nav-cta:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(255,79,94,.4); }

.hamburger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: .3rem;
}
.hamburger span {
  display: block; width: 22px; height: 2px;
  background: #fff; border-radius: 2px; transition: .3s;
}

@media (max-width: 768px) {
  .hamburger { display: flex; }
  .nav-links {
    display: none; flex-direction: column;
    position: absolute; top: 100%; left: 0; right: 0;
    background: rgba(26,10,60,.97);
    padding: 1.5rem 5%; gap: 1rem;
  }
  .nav-links.open { display: flex; }
  .nav-cta { display: none; }
}
</style>
