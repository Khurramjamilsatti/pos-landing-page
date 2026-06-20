<template>
  <div class="page-wrapper">
    <section class="page-hero">
      <div class="page-hero-inner">
        <div class="section-tag">We're Here to Help</div>
        <h1>How can we <span class="accent">support</span> you?</h1>
        <p>Get answers fast — from our help center, live specialists, or the community. Real humans, any time of day.</p>
      </div>
    </section>

    <!-- Resource cards -->
    <section class="support-resources">
      <div class="container">
        <div class="resource-grid">
          <div
            v-for="resource in resources"
            :key="resource.title"
            class="resource-card fade-up"
          >
            <div class="resource-icon">{{ resource.icon }}</div>
            <h3>{{ resource.title }}</h3>
            <p>{{ resource.desc }}</p>
            <button class="resource-action" @click="handleResource(resource)">
              {{ resource.action }} →
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact details -->
    <section class="support-contact">
      <div class="container">
        <div class="section-tag contact-tag">Reach Us Directly</div>
        <h2 class="contact-title">Prefer to <span class="accent">talk</span> to us?</h2>
        <p class="contact-lead">
          Our specialists are on standby around the clock. Pick whichever channel suits you —
          we typically reply in minutes, not days.
        </p>
        <div class="channel-grid">
          <div
            v-for="channel in channels"
            :key="channel.label"
            class="channel-card fade-up"
          >
            <div class="channel-icon">{{ channel.icon }}</div>
            <div class="channel-info">
              <span class="channel-label">{{ channel.label }}</span>
              <span class="channel-value">{{ channel.value }}</span>
              <span class="channel-note">{{ channel.note }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section class="support-faqs">
      <div class="container">
        <div class="section-tag faq-tag">Common Questions</div>
        <h2 class="faqs-title">Frequently asked <span class="accent">questions</span></h2>
        <div class="faq-list">
          <details
            v-for="faq in faqs"
            :key="faq.q"
            class="faq-item fade-up"
          >
            <summary>{{ faq.q }}</summary>
            <p>{{ faq.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <CtaSection />

    <!-- Post your Problem modal -->
    <Teleport to="body">
      <div v-if="modalOpen" class="modal-overlay" @click.self="closeForm">
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="support-form-title">
          <button class="modal-close" @click="closeForm" aria-label="Close">×</button>

          <template v-if="!submitted">
            <h2 id="support-form-title" class="modal-title">Post your <span class="accent">problem</span></h2>
            <p class="modal-sub">Tell us what's going on and our team will get back to you fast.</p>

            <form class="support-form" @submit.prevent="submitForm">
              <div class="form-row">
                <div class="field">
                  <label for="sf-name">Name</label>
                  <input id="sf-name" v-model="form.name" type="text" placeholder="Jane Doe" />
                  <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
                </div>
                <div class="field">
                  <label for="sf-email">Email</label>
                  <input id="sf-email" v-model="form.email" type="email" placeholder="jane@business.com" />
                  <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
                </div>
              </div>

              <div class="form-row">
                <div class="field">
                  <label for="sf-topic">Topic</label>
                  <select id="sf-topic" v-model="form.topic">
                    <option value="" disabled>Select a topic</option>
                    <option v-for="t in topics" :key="t" :value="t">{{ t }}</option>
                  </select>
                </div>
                <div class="field">
                  <label for="sf-priority">Priority</label>
                  <select id="sf-priority" v-model="form.priority">
                    <option v-for="p in priorities" :key="p" :value="p">{{ p }}</option>
                  </select>
                </div>
              </div>

              <div class="field">
                <label for="sf-message">Describe your problem</label>
                <textarea id="sf-message" v-model="form.message" rows="4" placeholder="Tell us what happened…"></textarea>
                <span v-if="errors.message" class="field-error">{{ errors.message }}</span>
              </div>

              <button type="submit" class="btn-primary form-submit" :disabled="submitting">
                {{ submitting ? 'Sending…' : 'Submit Problem' }}
              </button>
            </form>
          </template>

          <div v-else class="form-success">
            <div class="success-icon">✅</div>
            <h2 class="modal-title">Got it!</h2>
            <p class="modal-sub">Thanks, {{ form.name }} — our support team will reach out at {{ form.email }} shortly.</p>
            <button class="btn-primary" @click="closeForm">Close</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import CtaSection from '../components/CtaSection.vue'
import { useScrollAnimation, useSupportController } from '../controllers/index.js'
import { supportResources, supportFaqs, supportChannels, supportTopics, supportPriorities, supportWhatsApp } from '../models/index.js'

useScrollAnimation()

const {
  modalOpen, form, errors, submitting, submitted,
  openForm, closeForm, submitForm, openWhatsApp,
} = useSupportController()

const resources = supportResources
const faqs = supportFaqs
const channels = supportChannels
const topics = supportTopics
const priorities = supportPriorities

function handleResource(resource) {
  if (resource.type === 'form') {
    openForm()
  } else if (resource.type === 'chat') {
    openWhatsApp(supportWhatsApp, "Hi POS Omni team, I'd like to start a chat with support.")
  } else if (resource.type === 'phone') {
    openWhatsApp(supportWhatsApp, "Hi POS Omni team, I need phone support please.")
  }
}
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

.container { max-width: 1000px; margin: 0 auto; }

/* Resource cards */
.support-resources { padding: 5rem 5%; background: var(--lavender); }
.resource-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.2rem;
}
.resource-card {
  background: #fff; border-radius: 20px; padding: 2rem 1.5rem;
  border: 2px solid transparent;
  transition: border-color .2s, transform .2s, box-shadow .2s;
  display: flex; flex-direction: column;
}
.resource-card:hover {
  border-color: var(--violet);
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(124,58,237,.12);
}
.resource-icon {
  font-size: 2rem; margin-bottom: 1rem;
  display: inline-block; align-self: flex-start;
  background: var(--lavender); border-radius: 14px;
  padding: .5rem .65rem;
}
.resource-card h3 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.05rem; font-weight: 700; margin-bottom: .4rem;
}
.resource-card p { font-size: .85rem; color: var(--gray); line-height: 1.6; flex: 1; }
.resource-action {
  margin-top: 1.2rem; align-self: flex-start;
  background: none; border: none; cursor: pointer;
  color: var(--violet); font-weight: 700; font-size: .85rem;
  font-family: 'Inter', sans-serif; transition: gap .2s;
}
.resource-action:hover { color: var(--coral); }

/* FAQs */
.support-faqs { padding: 5rem 5%; }
.faq-tag { color: var(--violet); margin-bottom: .6rem; }
.faqs-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 800;
  letter-spacing: -0.03em; margin-bottom: 2rem;
}
.faqs-title .accent { color: var(--coral); }

.faq-list { display: flex; flex-direction: column; gap: 1rem; }
.faq-item {
  background: var(--lavender); border-radius: 14px;
  padding: 1.2rem 1.5rem; border: 1px solid #EDE9FF;
}
.faq-item summary {
  cursor: pointer; font-weight: 600; font-size: .95rem;
  list-style: none; display: flex; justify-content: space-between; align-items: center;
}
.faq-item summary::after { content: '+'; font-size: 1.3rem; color: var(--violet); }
.faq-item[open] summary::after { content: '−'; }
.faq-item p { margin-top: .8rem; font-size: .88rem; color: var(--gray); line-height: 1.7; }

/* Contact details */
.support-contact { padding: 5rem 5%; background: var(--lavender); }
.contact-tag { color: var(--violet); margin-bottom: .6rem; }
.contact-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 800;
  letter-spacing: -0.03em; margin-bottom: .8rem;
}
.contact-title .accent { color: var(--coral); }
.contact-lead { font-size: .95rem; color: var(--gray); line-height: 1.7; max-width: 60ch; margin-bottom: 2.5rem; }

.channel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.2rem;
}
.channel-card {
  background: #fff; border-radius: 16px; padding: 1.3rem 1.5rem;
  border: 1px solid #EDE9FF;
  display: flex; align-items: flex-start; gap: 1rem;
  transition: transform .2s, box-shadow .2s;
}
.channel-card:hover { transform: translateY(-3px); box-shadow: 0 10px 26px rgba(124,58,237,.1); }
.channel-icon { font-size: 1.5rem; }
.channel-info { display: flex; flex-direction: column; gap: .15rem; }
.channel-label {
  font-size: .72rem; text-transform: uppercase; letter-spacing: .06em;
  font-weight: 700; color: var(--violet);
}
.channel-value { font-size: .92rem; font-weight: 600; color: var(--indigo); }
.channel-note { font-size: .8rem; color: var(--gray); }

/* Modal */
.modal-overlay {
  position: fixed; inset: 0; z-index: 200;
  background: rgba(13,5,32,.65); backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center;
  padding: 1.5rem;
}
.modal {
  background: #fff; border-radius: 24px;
  width: 100%; max-width: 560px;
  padding: 2.5rem; position: relative;
  max-height: 90vh; overflow-y: auto;
  box-shadow: 0 30px 80px rgba(13,5,32,.4);
}
.modal-close {
  position: absolute; top: 1.1rem; right: 1.3rem;
  background: none; border: none; cursor: pointer;
  font-size: 1.8rem; line-height: 1; color: var(--gray);
  transition: color .2s;
}
.modal-close:hover { color: var(--coral); }
.modal-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.6rem; font-weight: 800; letter-spacing: -0.03em;
  margin-bottom: .4rem;
}
.modal-title .accent { color: var(--coral); }
.modal-sub { font-size: .9rem; color: var(--gray); line-height: 1.6; margin-bottom: 1.8rem; }

.support-form { display: flex; flex-direction: column; gap: 1.1rem; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.field { display: flex; flex-direction: column; gap: .35rem; }
.field label { font-size: .82rem; font-weight: 600; color: var(--indigo); }
.field input,
.field select,
.field textarea {
  font-family: 'Inter', sans-serif; font-size: .9rem;
  padding: .7rem .9rem; border: 1px solid #E5E0F5; border-radius: 12px;
  background: var(--lavender); color: var(--indigo);
  transition: border-color .2s, box-shadow .2s; resize: vertical;
}
.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none; border-color: var(--violet);
  box-shadow: 0 0 0 3px rgba(124,58,237,.15);
}
.field-error { font-size: .76rem; color: var(--coral); font-weight: 500; }

.form-submit { margin-top: .5rem; width: 100%; border: none; cursor: pointer; }
.form-submit:disabled { opacity: .6; cursor: not-allowed; }

.form-success { text-align: center; padding: 1.5rem 0; }
.success-icon { font-size: 3rem; margin-bottom: 1rem; }
.form-success .btn-primary { border: none; cursor: pointer; margin-top: 1rem; }

@media (max-width: 560px) {
  .form-row { grid-template-columns: 1fr; }
  .modal { padding: 2rem 1.5rem; }
}
</style>
