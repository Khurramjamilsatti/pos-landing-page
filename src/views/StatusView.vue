<template>
  <div class="page-wrapper">
    <section class="page-hero">
      <div class="page-hero-inner">
        <div class="section-tag">System Status</div>
        <h1>All systems <span class="accent-green">operational</span></h1>
        <p>Real-time status of POS Omni services. We update this page the moment anything changes.</p>
      </div>
    </section>

    <section class="status-body">
      <div class="container">
        <!-- Overall banner -->
        <div class="status-banner fade-up">
          <span class="status-dot"></span>
          All services are running normally
        </div>

        <!-- Service list -->
        <div class="service-list fade-up">
          <div
            v-for="service in services"
            :key="service.name"
            class="service-row"
          >
            <span class="service-name">{{ service.name }}</span>
            <span class="service-status">
              <span class="status-dot small"></span>
              Operational
            </span>
          </div>
        </div>

        <!-- Incidents -->
        <h2 class="incidents-title fade-up">Recent incidents</h2>
        <div class="incident-list">
          <div
            v-for="incident in incidents"
            :key="incident.title"
            class="incident-card fade-up"
          >
            <div class="incident-head">
              <span class="incident-date">{{ incident.date }}</span>
              <span v-if="incident.resolved" class="incident-badge">Resolved</span>
            </div>
            <h3>{{ incident.title }}</h3>
            <p>{{ incident.detail }}</p>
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
import { statusServices, statusIncidents } from '../models/index.js'

useScrollAnimation()

const services = statusServices
const incidents = statusIncidents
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
.page-hero .accent-green { color: #34D399; }
.page-hero p { color: rgba(255,255,255,.6); font-size: 1.05rem; line-height: 1.7; }
.page-hero .section-tag { color: #C4B5FD; margin-bottom: .8rem; }

.status-body { padding: 5rem 5%; }
.container { max-width: 760px; margin: 0 auto; }

.status-dot {
  width: 10px; height: 10px; border-radius: 50%;
  background: #34D399; display: inline-block;
  box-shadow: 0 0 0 4px rgba(52,211,153,.2);
}
.status-dot.small { width: 8px; height: 8px; box-shadow: 0 0 0 3px rgba(52,211,153,.2); }

.status-banner {
  display: flex; align-items: center; gap: .8rem;
  background: rgba(52,211,153,.1); border: 1px solid rgba(52,211,153,.3);
  color: #059669; border-radius: 14px;
  padding: 1.1rem 1.5rem; font-weight: 600; font-size: .95rem;
  margin-bottom: 2rem;
}

.service-list {
  border: 1px solid #EDE9FF; border-radius: 16px;
  overflow: hidden; margin-bottom: 3.5rem;
}
.service-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 1.1rem 1.5rem; border-bottom: 1px solid #EDE9FF;
}
.service-row:last-child { border-bottom: none; }
.service-name { font-weight: 600; font-size: .92rem; }
.service-status {
  display: inline-flex; align-items: center; gap: .5rem;
  color: #059669; font-size: .85rem; font-weight: 600;
}

.incidents-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.4rem; font-weight: 800; letter-spacing: -0.02em;
  margin-bottom: 1.2rem;
}
.incident-list { display: flex; flex-direction: column; gap: 1rem; }
.incident-card {
  background: var(--lavender); border: 1px solid #EDE9FF;
  border-radius: 14px; padding: 1.3rem 1.5rem;
}
.incident-head {
  display: flex; align-items: center; gap: .8rem; margin-bottom: .5rem;
}
.incident-date { font-size: .8rem; color: var(--gray); font-weight: 500; }
.incident-badge {
  background: rgba(52,211,153,.15); color: #059669;
  font-size: .72rem; font-weight: 700; border-radius: 50px;
  padding: .2rem .7rem; text-transform: uppercase; letter-spacing: .04em;
}
.incident-card h3 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1rem; font-weight: 700; margin-bottom: .4rem;
}
.incident-card p { font-size: .85rem; color: var(--gray); line-height: 1.7; }
</style>
