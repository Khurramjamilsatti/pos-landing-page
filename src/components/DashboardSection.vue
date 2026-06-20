<template>
  <section class="mockup-section">
    <div class="mockup-inner">
      <!-- Text side -->
      <div class="mockup-text">
        <div class="section-tag">Your Command Center</div>
        <h2 class="section-title">
          A dashboard that actually <span class="accent">makes sense</span>
        </h2>
        <p>
          Know exactly how your business is performing at any moment. POS Omni turns
          raw transactions into clear, actionable insight — so you can make better
          decisions faster.
        </p>
        <ul class="check-list">
          <li v-for="item in checklist" :key="item">{{ item }}</li>
        </ul>
        <a href="#cta" class="btn-primary">See the Full Dashboard</a>
      </div>

      <!-- Dashboard card -->
      <div class="dash-card">
        <div class="dash-header">
          <span>Today's Revenue</span>
          <span class="dash-badge">{{ data.badge }}</span>
        </div>
        <div class="dash-big">{{ data.totalRevenue }}</div>
        <div class="dash-sub">{{ data.subtitle }}</div>

        <div class="dash-bars">
          <div v-for="loc in data.locations" :key="loc.label" class="bar-row">
            <div class="bar-label">{{ loc.label }}</div>
            <div class="bar-outer">
              <div class="bar-inner" :style="{ width: loc.pct + '%', background: loc.gradient }"></div>
            </div>
            <div class="bar-val">{{ loc.value }}</div>
          </div>
        </div>

        <div class="dash-transactions">
          <div v-for="txn in data.transactions" :key="txn.name" class="txn-row">
            <div class="txn-left">
              <div class="txn-icon" :style="{ background: txn.bg }">{{ txn.icon }}</div>
              <div>
                <div class="txn-name">{{ txn.name }}</div>
                <div class="txn-type">{{ txn.type }}</div>
              </div>
            </div>
            <div class="txn-amt">{{ txn.amount }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { dashboardData, dashboardChecklist } from '../models/index.js'

const data = dashboardData
const checklist = dashboardChecklist
</script>

<style scoped>
.mockup-section {
  padding: 5rem 5%;
  background: var(--indigo);
  overflow: hidden; position: relative;
}
.mockup-section::before {
  content: '';
  position: absolute; top: -100px; right: -100px;
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(255,79,94,.2) 0%, transparent 70%);
  pointer-events: none;
}

.mockup-inner {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 4rem; align-items: center; max-width: 1100px; margin: 0 auto;
}

.mockup-text .section-tag { color: #C4B5FD; }
.mockup-text :deep(.section-title) { color: #fff; }
.mockup-text .section-title { color: #fff; }
.mockup-text .section-title .accent { color: var(--yellow); }
.mockup-text p { color: rgba(255,255,255,.65); font-size: .95rem; line-height: 1.8; margin-bottom: 1.5rem; }

.check-list { list-style: none; display: flex; flex-direction: column; gap: .8rem; margin-bottom: 2rem; }
.check-list li {
  display: flex; align-items: center; gap: .75rem;
  color: rgba(255,255,255,.85); font-size: .9rem;
}
.check-list li::before {
  content: '✓';
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.4rem; height: 1.4rem; border-radius: 50%;
  background: var(--yellow); color: var(--indigo);
  font-size: .75rem; font-weight: 800; flex-shrink: 0;
}

/* Dashboard card */
.dash-card {
  background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12);
  border-radius: 20px; padding: 1.5rem;
}
.dash-header {
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem;
}
.dash-header span {
  font-family: 'Space Grotesk', sans-serif;
  font-size: .8rem; font-weight: 700;
  color: rgba(255,255,255,.6); letter-spacing: .06em; text-transform: uppercase;
}
.dash-badge {
  background: rgba(255,210,63,.15); color: var(--yellow);
  border-radius: 50px; padding: .2rem .7rem; font-size: .75rem; font-weight: 700;
}
.dash-big {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2.4rem; font-weight: 800; color: #fff;
  letter-spacing: -0.04em; margin-bottom: .2rem;
}
.dash-sub { font-size: .8rem; color: rgba(255,255,255,.45); margin-bottom: 1.5rem; }

.dash-bars { display: flex; flex-direction: column; gap: .7rem; }
.bar-row { display: flex; align-items: center; gap: .8rem; }
.bar-label { font-size: .78rem; color: rgba(255,255,255,.55); width: 70px; flex-shrink: 0; }
.bar-outer { flex: 1; height: 6px; background: rgba(255,255,255,.08); border-radius: 3px; }
.bar-inner { height: 100%; border-radius: 3px; }
.bar-val { font-size: .78rem; color: rgba(255,255,255,.6); width: 35px; text-align: right; flex-shrink: 0; }

.dash-transactions { margin-top: 1.2rem; display: flex; flex-direction: column; gap: .6rem; }
.txn-row {
  display: flex; align-items: center; justify-content: space-between;
  background: rgba(255,255,255,.04); border-radius: 10px; padding: .55rem .8rem;
}
.txn-left { display: flex; align-items: center; gap: .6rem; }
.txn-icon {
  width: 28px; height: 28px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-size: .8rem;
}
.txn-name { font-size: .82rem; color: rgba(255,255,255,.8); font-weight: 500; }
.txn-type { font-size: .72rem; color: rgba(255,255,255,.4); }
.txn-amt { font-size: .85rem; font-weight: 700; color: var(--yellow); }

@media (max-width: 768px) {
  .mockup-inner { grid-template-columns: 1fr; gap: 2.5rem; }
}
</style>
