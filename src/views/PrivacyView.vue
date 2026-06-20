<template>
  <div class="page-wrapper">
    <section class="page-hero">
      <div class="page-hero-inner">
        <div class="section-tag">Legal</div>
        <h1>Privacy <span class="accent">Policy</span></h1>
        <p>Last updated: June 1, 2026 — Your privacy matters. Here's exactly how we handle your data.</p>
      </div>
    </section>

    <section class="legal-body">
      <div class="container">
        <div
          v-for="section in sections"
          :key="section.title"
          class="legal-section fade-up"
        >
          <h2>{{ section.title }}</h2>
          <p>{{ section.body }}</p>
        </div>

        <p class="legal-contact fade-up">
          Questions about this policy? Email us at
          <a href="mailto:privacy@posomni.com">privacy@posomni.com</a>.
        </p>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<script setup>
import CtaSection from '../components/CtaSection.vue'
import { useScrollAnimation } from '../controllers/index.js'
import { privacySections } from '../models/index.js'

useScrollAnimation()

const sections = privacySections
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
.page-hero p { color: rgba(255,255,255,.6); font-size: 1.05rem; line-height: 1.7; }
.page-hero .section-tag { color: #C4B5FD; margin-bottom: .8rem; }

.legal-body { padding: 5rem 5%; }
.container { max-width: 760px; margin: 0 auto; }

.legal-section { margin-bottom: 2.5rem; }
.legal-section h2 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.3rem; font-weight: 800; letter-spacing: -0.02em;
  margin-bottom: .6rem; color: var(--indigo);
}
.legal-section p { font-size: .95rem; color: var(--gray); line-height: 1.8; }

.legal-contact {
  margin-top: 3rem; padding-top: 2rem;
  border-top: 1px solid #EDE9FF;
  font-size: .95rem; color: var(--gray); line-height: 1.7;
}
.legal-contact a { color: var(--violet); font-weight: 600; text-decoration: none; }
.legal-contact a:hover { text-decoration: underline; }
</style>
