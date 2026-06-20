<template>
  <section class="hero">
    <div class="hero-eyebrow">The POS Built for Every Business</div>
    <h1>Sell More. <span class="hl-coral">Stress</span> <span class="hl-yellow">Less.</span></h1>
    <p class="hero-sub">
      POS Omni powers restaurants, retailers, salons, gyms, and every business in between —
      with one elegant platform built for speed, insight, and growth.
    </p>
    <div class="hero-btns">
      <a href="#cta" class="btn-primary" @click.prevent="scrollTo('#cta')">Start Free for 30 Days</a>
      <a href="#features" class="btn-ghost" @click.prevent="scrollTo('#features')">See How It Works</a>
    </div>

    <!-- Live Ticker -->
    <div class="ticker-wrap">
      <div class="ticker-track">
        <div
          v-for="(item, i) in allItems"
          :key="i"
          class="ticker-item"
        >
          <span class="t-icon">{{ item.icon }}</span>
          {{ item.name }}
          <span class="t-sep">·</span>
          {{ item.detail }}
          <span class="t-sep">·</span>
          <span class="t-amt">{{ item.amount }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useTickerController } from '../controllers/index.js'
import { useNavController } from '../controllers/index.js'

const { allItems } = useTickerController()
const { scrollTo } = useNavController()
</script>

<style scoped>
.hero {
  min-height: 100vh;
  background: var(--dark);
  display: flex; flex-direction: column;
  justify-content: center; align-items: center;
  text-align: center;
  padding: 8rem 5% 0;
  position: relative; overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,.35) 0%, transparent 70%),
    radial-gradient(ellipse 50% 40% at 10% 80%, rgba(255,79,94,.2) 0%, transparent 60%),
    radial-gradient(ellipse 40% 40% at 90% 70%, rgba(255,210,63,.15) 0%, transparent 60%);
  pointer-events: none;
}

.hero-eyebrow {
  display: inline-flex; align-items: center; gap: .5rem;
  background: rgba(124,58,237,.25); border: 1px solid rgba(124,58,237,.5);
  color: #C4B5FD; border-radius: 50px;
  padding: .35rem 1rem; font-size: .82rem; font-weight: 600;
  letter-spacing: .06em; text-transform: uppercase;
  margin-bottom: 1.8rem; position: relative;
}
.hero-eyebrow::before { content: '●'; color: var(--yellow); font-size: .6rem; }

h1 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.8rem, 7vw, 6rem);
  font-weight: 800; line-height: 1.05; letter-spacing: -0.04em;
  color: #fff; max-width: 14ch; margin: 0 auto 1.5rem;
  position: relative;
}
.hl-coral { color: var(--coral); }
.hl-yellow { color: var(--yellow); }

.hero-sub {
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: rgba(255,255,255,.65);
  max-width: 52ch; line-height: 1.7;
  margin: 0 auto 2.5rem; position: relative;
}

.hero-btns {
  display: flex; gap: 1rem; flex-wrap: wrap;
  justify-content: center; margin-bottom: 4rem; position: relative;
}

/* ── Ticker ── */
.ticker-wrap {
  width: 100%; overflow: hidden;
  background: rgba(124,58,237,.15);
  border-top: 1px solid rgba(124,58,237,.3);
  border-bottom: 1px solid rgba(124,58,237,.3);
  padding: .8rem 0; margin-top: auto;
}
.ticker-track {
  display: flex; white-space: nowrap;
  animation: ticker-scroll 30s linear infinite;
}
.ticker-item {
  display: inline-flex; align-items: center; gap: .5rem;
  padding: 0 2.5rem; font-size: .85rem; color: rgba(255,255,255,.8);
}
.t-icon { font-size: 1rem; }
.t-amt  { color: var(--yellow); font-weight: 700; }
.t-sep  { color: rgba(124,58,237,.6); }
</style>
