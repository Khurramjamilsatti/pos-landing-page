<template>
  <section class="industries" id="industries">
    <div class="">
      <div class="section-tag">Industries We Serve</div>
      <h2 class="section-title">Built for <span class="accent">your</span> kind of business</h2>
    </div>
    <div class="industry-grid">
      <div
        v-for="industry in industries"
        :key="industry.title"
        class="industry-card"
      >
        <div class="industry-icon">{{ industry.icon }}</div>
        <h3>{{ industry.title }}</h3>
        <p>{{ industry.desc }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { industries } from '../models/index.js'
</script>

<style scoped>
.industries { padding: 6rem 5%; background: var(--lavender); }

.industry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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
