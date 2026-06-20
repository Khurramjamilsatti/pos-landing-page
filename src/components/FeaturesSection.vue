<template>
  <section class="features" id="features">
    <div class="features-header">
      <div class="section-tag">Core Features</div>
      <h2 class="section-title">Everything you need, <span class="accent">nothing</span> you don't</h2>
    </div>
    <div class="features-grid">
      <div
        v-for="feature in features"
        :key="feature.title"
        class="feature-card"
      >
        <div class="feature-bar" :style="{ background: feature.gradient }"></div>
        <h3>{{ feature.icon }} {{ feature.title }}</h3>
        <p>{{ feature.desc }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { features } from '../models/index.js'
</script>

<style scoped>
.features { padding: 6rem 5%; }
.features-header { max-width: 50ch; margin-bottom: 4rem; }

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}
.feature-card {
  padding: 2rem; border-radius: 20px;
  border: 1px solid #EDE9FF;
  transition: box-shadow .2s;
}
.feature-card:hover { box-shadow: 0 8px 24px rgba(124,58,237,.08); }

.feature-bar { height: 4px; border-radius: 2px; margin-bottom: 1.5rem; width: 40px; }

.feature-card h3 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.1rem; font-weight: 700; margin-bottom: .6rem;
}
.feature-card p { font-size: .9rem; color: var(--gray); line-height: 1.7; }
</style>
