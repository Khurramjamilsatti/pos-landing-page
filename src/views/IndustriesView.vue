<template>
  <div class="page-wrapper">
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="page-hero-inner">
        <div class="section-tag">Industries We Serve</div>
        <h1>Built for <span class="accent">your</span> kind of business</h1>
        <p>From bustling restaurants to boutique salons, POS Omni adapts to the way you work — with tools tailored to your industry.</p>
      </div>
    </section>

    <!-- Industry Grid -->
    <section class="industries-page">
      <div class="container">
        <div class="industry-grid">
          <div
            v-for="industry in industries"
            :key="industry.title"
            class="industry-card fade-up"
          >
            <div class="industry-icon">{{ industry.icon }}</div>
            <h3>{{ industry.title }}</h3>
            <p>{{ industry.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<script setup>
import CtaSection from '../components/CtaSection.vue'
import { useScrollAnimation } from '../controllers/index.js'
import { industries } from '../models/index.js'

useScrollAnimation()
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

.industries-page { padding: 5rem 5%; background: var(--lavender); }
.container { max-width: 1100px; margin: 0 auto; }

.industry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.2rem;
}
.industry-card {
  background: #fff; border-radius: 20px; padding: 2rem 1.5rem;
  border: 2px solid transparent;
  transition: border-color .2s, transform .2s, box-shadow .2s;
  cursor: default;
}
.industry-card:hover {
  border-color: var(--violet);
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(124,58,237,.12);
}
.industry-icon {
  font-size: 2.2rem; margin-bottom: 1rem;
  display: inline-block;
  background: var(--lavender); border-radius: 14px;
  padding: .5rem .65rem;
}
.industry-card h3 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.05rem; font-weight: 700; margin-bottom: .4rem;
}
.industry-card p { font-size: .85rem; color: var(--gray); line-height: 1.6; }
</style>
