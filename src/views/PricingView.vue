<template>
  <div class="page-wrapper">
    <!-- Hero -->
    <section class="page-hero">
      <div class="page-hero-inner">
        <div class="section-tag">Simple, Honest Pricing</div>
        <h1>The right plan for <span class="accent">every stage</span></h1>
        <p>No hidden fees. No lock-in contracts. Cancel any time.</p>

        <!-- Billing toggle -->
        <div class="billing-toggle">
          <span :class="{ active: !annual }" @click="annual = false">Monthly</span>
          <button
            class="toggle-btn"
            :class="{ on: annual }"
            @click="annual = !annual"
            aria-label="Toggle billing period"
          >
            <span class="toggle-knob"></span>
          </button>
          <span :class="{ active: annual }" @click="annual = true">
            Annual <em class="save-badge">Save 20%</em>
          </span>
        </div>
      </div>
    </section>

    <!-- Pricing Cards -->
    <section class="pricing-full">
      <div class="container">
        <div class="pricing-cards">
          <div
            v-for="plan in plans"
            :key="plan.name"
            class="price-card fade-up"
            :class="{ featured: plan.featured }"
          >
            <div v-if="plan.badge" class="plan-badge">{{ plan.badge }}</div>
            <div class="plan-name" :style="plan.featured ? {} : { color: plan.nameColor }">
              {{ plan.name }}
            </div>
            <div class="plan-price" :style="plan.featured ? { color: 'var(--yellow)' } : {}">
              {{ annual ? plan.annualPrice : plan.price }}
            </div>
            <div class="plan-period">
              {{ annual ? '/ month, billed annually' : plan.period }}
            </div>
            <ul class="plan-features">
              <li v-for="f in plan.features" :key="f">{{ f }}</li>
            </ul>
            <router-link
              to="/contact"
              :class="plan.featured ? 'btn-primary' : 'btn-ghost-dark'"
            >{{ plan.cta }}</router-link>
          </div>
        </div>

        <!-- Feature comparison table -->
        <div class="comparison fade-up">
          <h2>Full feature comparison</h2>
          <div class="comp-table">
            <div class="comp-header">
              <div class="comp-feat-col">Feature</div>
              <div v-for="plan in plans" :key="plan.name" class="comp-plan-col" :class="{ featured: plan.featured }">
                {{ plan.name }}
              </div>
            </div>
            <div
              v-for="row in comparisonRows"
              :key="row.feature"
              class="comp-row"
            >
              <div class="comp-feat-col">{{ row.feature }}</div>
              <div
                v-for="(val, i) in row.values"
                :key="i"
                class="comp-plan-col"
                :class="{ featured: i === 1 }"
              >
                <span v-if="val === true" class="check">✓</span>
                <span v-else-if="val === false" class="cross">—</span>
                <span v-else class="val-text">{{ val }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="faq-section">
      <div class="container">
        <div class="section-tag" style="text-align:center">FAQs</div>
        <h2 class="faq-title">Common questions</h2>
        <div class="faq-list">
          <div
            v-for="faq in faqs"
            :key="faq.q"
            class="faq-item fade-up"
            :class="{ open: faq.open }"
            @click="faq.open = !faq.open"
          >
            <div class="faq-q">{{ faq.q }} <span class="faq-arrow">{{ faq.open ? '−' : '+' }}</span></div>
            <div v-if="faq.open" class="faq-a">{{ faq.a }}</div>
          </div>
        </div>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CtaSection from '../components/CtaSection.vue'
import { useScrollAnimation } from '../controllers/index.js'
import { plans, comparisonRows, pricingFaqs } from '../models/index.js'

useScrollAnimation()

const annual = ref(false)
const faqs = ref(pricingFaqs.map(f => ({ ...f, open: false })))
</script>

<style scoped>
.page-wrapper { padding-top: 72px; }

.page-hero {
  background: var(--dark); padding: 6rem 5% 5rem;
  text-align: center; position: relative; overflow: hidden;
}
.page-hero::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse 70% 60% at 50% 0%, rgba(124,58,237,.3) 0%, transparent 70%);
  pointer-events: none;
}
.page-hero-inner { position: relative; max-width: 600px; margin: 0 auto; }
.page-hero .section-tag { color: #C4B5FD; margin-bottom: .8rem; }
.page-hero h1 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800; color: #fff; letter-spacing: -0.04em;
  line-height: 1.1; margin-bottom: 1rem;
}
.page-hero .accent { color: var(--yellow); }
.page-hero p { color: rgba(255,255,255,.6); font-size: 1.05rem; margin-bottom: 2rem; }

/* Billing toggle */
.billing-toggle {
  display: inline-flex; align-items: center; gap: 1rem;
  color: rgba(255,255,255,.7); font-size: .9rem; cursor: pointer;
}
.billing-toggle .active { color: #fff; font-weight: 600; }
.toggle-btn {
  width: 48px; height: 26px; border-radius: 13px;
  background: rgba(255,255,255,.15); border: none; cursor: pointer;
  position: relative; transition: background .3s;
}
.toggle-btn.on { background: var(--violet); }
.toggle-knob {
  position: absolute; top: 3px; left: 3px;
  width: 20px; height: 20px; border-radius: 50%;
  background: #fff; transition: transform .3s;
}
.toggle-btn.on .toggle-knob { transform: translateX(22px); }
.save-badge {
  font-style: normal; font-size: .72rem; font-weight: 700;
  background: var(--coral); color: #fff;
  border-radius: 50px; padding: .1rem .5rem; margin-left: .3rem;
}

/* Pricing cards */
.pricing-full { padding: 5rem 5%; }
.container { max-width: 1100px; margin: 0 auto; }
.pricing-cards {
  display: flex; justify-content: center; flex-wrap: wrap;
  gap: 1.5rem; align-items: flex-end; margin-bottom: 5rem;
}
.price-card {
  background: var(--lavender); border: 2px solid #EDE9FF;
  border-radius: 24px; padding: 2.5rem 2rem; min-width: 240px; max-width: 300px; flex: 1;
  transition: transform .2s;
}
.price-card:hover { transform: translateY(-4px); }
.price-card.featured {
  background: linear-gradient(135deg, var(--indigo), #2D1269);
  border-color: var(--violet); padding: 3rem 2rem;
}
.plan-name { font-size: .78rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; margin-bottom: .8rem; }
.featured .plan-name { color: #C4B5FD; }
.plan-price { font-family: 'Space Grotesk', sans-serif; font-size: 2.5rem; font-weight: 800; letter-spacing: -0.04em; margin-bottom: .3rem; }
.plan-period { font-size: .8rem; color: var(--gray); margin-bottom: 1.5rem; }
.featured .plan-period { color: rgba(255,255,255,.5); }
.plan-features { list-style: none; display: flex; flex-direction: column; gap: .6rem; margin-bottom: 2rem; }
.plan-features li { font-size: .85rem; color: #374151; display: flex; align-items: center; gap: .5rem; }
.plan-features li::before { content: '✓'; color: var(--violet); font-weight: 800; }
.featured .plan-features li { color: rgba(255,255,255,.8); }
.featured .plan-features li::before { color: var(--yellow); }
.plan-badge {
  background: var(--coral); color: #fff;
  font-size: .7rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase;
  border-radius: 50px; padding: .25rem .7rem; display: inline-block; margin-bottom: 1rem;
}
.btn-ghost-dark {
  display: inline-block; text-decoration: none;
  border: 2px solid rgba(0,0,0,.2); border-radius: 50px;
  padding: .7rem 1.6rem; font-size: .9rem; font-weight: 600;
  color: var(--indigo); transition: border-color .2s;
}
.btn-ghost-dark:hover { border-color: var(--violet); color: var(--violet); }

/* Comparison table */
.comparison { margin-top: 2rem; }
.comparison h2 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem; font-weight: 800; margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}
.comp-table { border: 1px solid #EDE9FF; border-radius: 16px; overflow: hidden; }
.comp-header, .comp-row {
  display: grid; grid-template-columns: 2fr 1fr 1fr 1fr;
}
.comp-header {
  background: var(--lavender); font-weight: 700;
  font-size: .82rem; text-transform: uppercase; letter-spacing: .05em;
}
.comp-row { border-top: 1px solid #EDE9FF; }
.comp-row:hover { background: #FAF8FF; }
.comp-feat-col, .comp-plan-col {
  padding: .9rem 1.2rem; font-size: .88rem;
}
.comp-plan-col { text-align: center; }
.comp-plan-col.featured { background: rgba(124,58,237,.05); font-weight: 600; }
.check { color: var(--violet); font-weight: 800; font-size: 1rem; }
.cross { color: #D1D5DB; font-size: 1rem; }
.val-text { color: var(--indigo); }

/* FAQ */
.faq-section { padding: 5rem 5%; background: var(--lavender); }
.faq-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2rem; font-weight: 800; letter-spacing: -0.03em;
  text-align: center; margin-bottom: 2.5rem;
}
.faq-list { max-width: 700px; margin: 0 auto; display: flex; flex-direction: column; gap: .8rem; }
.faq-item {
  background: #fff; border-radius: 14px; padding: 1.2rem 1.5rem;
  cursor: pointer; border: 1px solid #EDE9FF; transition: box-shadow .2s;
}
.faq-item:hover { box-shadow: 0 4px 16px rgba(124,58,237,.08); }
.faq-q {
  display: flex; justify-content: space-between; align-items: center;
  font-weight: 600; font-size: .95rem;
}
.faq-arrow { color: var(--violet); font-size: 1.2rem; font-weight: 400; }
.faq-a { font-size: .88rem; color: var(--gray); line-height: 1.7; margin-top: .8rem; }

@media (max-width: 640px) {
  .comp-header, .comp-row { grid-template-columns: 1.5fr 1fr 1fr 1fr; }
  .comp-feat-col, .comp-plan-col { padding: .7rem .6rem; font-size: .78rem; }
}
</style>
