<template>
  <section class="pricing" id="pricing">
    <div class="">
      <div class="section-tag">Simple Pricing</div>
      <h2 class="section-title">Pick your plan, <span class="accent">scale freely</span></h2>
      <p class="pricing-sub">No setup fees. No contracts. Cancel any time.</p>
    </div>
    <div class="pricing-cards">
      <div
        v-for="plan in plans"
        :key="plan.name"
        class="price-card"
        :class="{ featured: plan.featured }"
      >
        <div v-if="plan.badge" class="plan-badge">{{ plan.badge }}</div>
        <div class="plan-name" :style="plan.featured ? {} : { color: plan.nameColor }">
          {{ plan.name }}
        </div>
        <div class="plan-price" :style="plan.featured ? { color: 'var(--yellow)' } : {}">
          {{ plan.price }}
        </div>
        <div class="plan-period">{{ plan.period }}</div>
        <ul class="plan-features">
          <li v-for="f in plan.features" :key="f">{{ f }}</li>
        </ul>
        <a
          href="#cta"
          :class="plan.featured ? 'btn-primary' : 'btn-ghost'"
          style="font-size:.9rem; padding:.7rem 1.6rem;"
        >{{ plan.cta }}</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { plans } from '../models/index.js'
</script>

<style scoped>
.pricing { padding: 6rem 5%; text-align: center; }
.pricing .section-title { margin: 0 auto 1rem; text-align: center; }
.pricing-sub { color: var(--gray); font-size: 1rem; margin-bottom: 3rem; }

.pricing-cards {
  display: flex; justify-content: center; flex-wrap: wrap;
  gap: 1.5rem; align-items: flex-end;
}

.price-card {
  background: var(--lavender); border: 2px solid #EDE9FF;
  border-radius: 24px; padding: 2.5rem 2rem; min-width: 220px;
  transition: transform .2s;
}
.price-card:hover { transform: translateY(-4px); }
.price-card.featured {
  background: linear-gradient(135deg, var(--indigo), #2D1269);
  border-color: var(--violet); padding: 3rem 2rem;
}

.plan-name { font-size: .78rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; margin-bottom: .8rem; }
.featured .plan-name { color: #C4B5FD; }

.plan-price {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2.5rem; font-weight: 800; letter-spacing: -0.04em; margin-bottom: .3rem;
}

.plan-period { font-size: .8rem; color: var(--gray); margin-bottom: 1.5rem; }
.featured .plan-period { color: rgba(255,255,255,.5); }

.plan-features { list-style: none; display: flex; flex-direction: column; gap: .6rem; margin-bottom: 2rem; }
.plan-features li {
  font-size: .85rem; color: #374151;
  display: flex; align-items: center; gap: .5rem;
}
.plan-features li::before { content: '✓'; color: var(--violet); font-weight: 800; }
.featured .plan-features li { color: rgba(255,255,255,.8); }
.featured .plan-features li::before { color: var(--yellow); }

.plan-badge {
  background: var(--coral); color: #fff;
  font-size: .7rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase;
  border-radius: 50px; padding: .25rem .7rem;
  display: inline-block; margin-bottom: 1rem;
}

/* Override btn-ghost on dark cards */
.featured .btn-ghost {
  border-color: rgba(255,255,255,.3); color: #fff;
}
</style>
