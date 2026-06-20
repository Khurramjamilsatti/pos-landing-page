<template>
  <section class="stats">
    <div v-for="stat in stats" :key="stat.label" class="stat-item">
      <div class="stat-num">{{ stat.value }}</div>
      <div class="stat-label">{{ stat.label }}</div>
    </div>
  </section>
</template>

<script setup>
import { stats } from '../models/index.js'
</script>

<style scoped>
.stats {
  display: flex; justify-content: center; flex-wrap: wrap;
  gap: 3rem; padding: 5rem 5%;
  border-bottom: 1px solid #EDE9FF;
}
.stat-item { text-align: center; }
.stat-num {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 3rem; font-weight: 800; letter-spacing: -0.04em;
  background: linear-gradient(135deg, var(--violet), var(--coral));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.stat-label { font-size: .9rem; color: var(--gray); font-weight: 500; margin-top: .3rem; }
</style>
