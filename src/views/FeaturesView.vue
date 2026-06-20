<template>
  <div class="page-wrapper">
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="page-hero-inner">
        <div class="section-tag">Everything You Need</div>
        <h1>Features built for <span class="accent">real businesses</span></h1>
        <p>POS Omni packs enterprise-grade tools into an interface anyone can learn in minutes.</p>
      </div>
    </section>

    <!-- Feature Categories -->
    <section class="feat-categories">
      <div class="container">
        <div
          v-for="cat in categories"
          :key="cat.title"
          class="feat-category fade-up"
        >
          <div class="cat-header">
            <div class="cat-icon">{{ cat.icon }}</div>
            <div>
              <h2>{{ cat.title }}</h2>
              <p class="cat-sub">{{ cat.subtitle }}</p>
            </div>
          </div>
          <div class="cat-grid">
            <div
              v-for="item in cat.items"
              :key="item.name"
              class="cat-item"
            >
              <div class="cat-item-dot" :style="{ background: cat.color }"></div>
              <div>
                <div class="cat-item-name">{{ item.name }}</div>
                <div class="cat-item-desc">{{ item.desc }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Integrations Banner -->
    <section class="integrations-banner">
      <div class="container">
        <div class="int-text fade-up">
          <div class="section-tag">Integrations</div>
          <h2>Connects with <span class="accent-yellow">800+</span> tools you already use</h2>
          <p>From accounting to delivery, loyalty to payroll — POS Omni plugs into your existing stack in minutes.</p>
          <router-link to="/contact" class="btn-primary">Book a Demo</router-link>
        </div>
        <div class="int-chips fade-up">
          <span v-for="tool in integrationTools" :key="tool" class="int-chip">{{ tool }}</span>
        </div>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<script setup>
import CtaSection from '../components/CtaSection.vue'
import { useScrollAnimation } from '../controllers/index.js'
import { featureCategories, integrationTools } from '../models/index.js'

useScrollAnimation()

const categories = featureCategories
</script>

<style scoped>
.page-wrapper { padding-top: 72px; }

.page-hero {
  background: var(--dark);
  padding: 6rem 5% 5rem;
  position: relative; overflow: hidden;
  text-align: center;
}
.page-hero::before {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 70% 60% at 50% 0%, rgba(124,58,237,.3) 0%, transparent 70%);
  pointer-events: none;
}
.page-hero-inner { position: relative; max-width: 650px; margin: 0 auto; }
.page-hero h1 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800; color: #fff; letter-spacing: -0.04em;
  line-height: 1.1; margin-bottom: 1rem;
}
.page-hero .accent { color: var(--coral); }
.page-hero p { color: rgba(255,255,255,.6); font-size: 1.1rem; line-height: 1.7; }
.page-hero .section-tag { color: #C4B5FD; margin-bottom: .8rem; }

.feat-categories { padding: 5rem 5%; }
.container { max-width: 1100px; margin: 0 auto; }

.feat-category {
  margin-bottom: 4rem;
  padding: 2.5rem;
  border: 1px solid #EDE9FF;
  border-radius: 24px;
  background: var(--lavender);
}

.cat-header {
  display: flex; align-items: flex-start; gap: 1.2rem; margin-bottom: 2rem;
}
.cat-icon {
  font-size: 2rem;
  background: #fff; border-radius: 14px;
  padding: .6rem .75rem; flex-shrink: 0;
}
.cat-header h2 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.4rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: .3rem;
}
.cat-sub { font-size: .9rem; color: var(--gray); }

.cat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}
.cat-item {
  display: flex; align-items: flex-start; gap: .8rem;
  background: #fff; border-radius: 14px; padding: 1rem 1.2rem;
}
.cat-item-dot {
  width: 8px; height: 8px; border-radius: 50%;
  flex-shrink: 0; margin-top: 5px;
}
.cat-item-name { font-size: .9rem; font-weight: 600; margin-bottom: .2rem; }
.cat-item-desc { font-size: .82rem; color: var(--gray); line-height: 1.5; }

/* Integrations banner */
.integrations-banner {
  padding: 5rem 5%;
  background: var(--indigo);
}
.integrations-banner .container {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 4rem; align-items: center;
}
.int-text .section-tag { color: #C4B5FD; }
.int-text h2 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 800;
  color: #fff; letter-spacing: -0.03em; line-height: 1.2; margin-bottom: 1rem;
}
.accent-yellow { color: var(--yellow); }
.int-text p { color: rgba(255,255,255,.6); font-size: .95rem; line-height: 1.7; margin-bottom: 1.5rem; }

.int-chips { display: flex; flex-wrap: wrap; gap: .7rem; }
.int-chip {
  background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.15);
  color: rgba(255,255,255,.75); border-radius: 50px;
  padding: .4rem 1rem; font-size: .82rem; font-weight: 500;
  transition: background .2s;
}
.int-chip:hover { background: rgba(124,58,237,.3); }

@media (max-width: 768px) {
  .integrations-banner .container { grid-template-columns: 1fr; }
}
</style>
