<template>
  <section class="testimonials" id="testimonials">
    <div class="">
      <div class="section-tag">Customer Stories</div>
      <h2 class="section-title">Loved by businesses of <span class="accent">every shape</span></h2>
    </div>
    <div class="testi-grid">
      <div
        v-for="t in testimonials"
        :key="t.name"
        class="testi-card"
      >
        <div class="testi-stars">{{ '★'.repeat(t.stars) }}</div>
        <p class="testi-text">{{ t.text }}</p>
        <div class="testi-author">
          <div class="testi-avatar" :style="{ background: t.gradient }">{{ t.initials }}</div>
          <div>
            <div class="testi-name">{{ t.name }}</div>
            <div class="testi-biz">{{ t.biz }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { testimonials } from '../models/index.js'
</script>

<style scoped>
.testimonials { padding: 6rem 5%; background: var(--lavender); }
.testimonials .section-title { margin-bottom: 3rem; }

.testi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
.testi-card {
  background: #fff; border-radius: 20px; padding: 2rem;
  border: 1px solid #EDE9FF;
}
.testi-stars { color: var(--yellow); font-size: 1rem; margin-bottom: 1rem; letter-spacing: 2px; }
.testi-text { font-size: .92rem; color: #374151; line-height: 1.75; margin-bottom: 1.5rem; font-style: italic; }

.testi-author { display: flex; align-items: center; gap: .8rem; }
.testi-avatar {
  width: 38px; height: 38px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; font-weight: 700; color: #fff; flex-shrink: 0;
}
.testi-name { font-size: .85rem; font-weight: 700; }
.testi-biz  { font-size: .78rem; color: var(--gray); }
</style>
