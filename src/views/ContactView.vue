<template>
  <div class="page-wrapper">
    <section class="page-hero">
      <div class="page-hero-inner">
        <div class="section-tag">Get in Touch</div>
        <h1>Let's find the right <span class="accent">plan for you</span></h1>
        <p>Book a free 30-minute demo and see POS Omni in action for your specific industry.</p>
      </div>
    </section>

    <section class="contact-body">
      <div class="contact-grid container">

        <!-- Contact Form -->
        <div class="form-card fade-up">
          <h2>Book a Demo</h2>
          <p class="form-sub">Fill in the details and we'll reach out within 1 business day.</p>

          <div v-if="formSuccess" class="success-banner">
            🎉 Thanks, {{ form.name }}! We'll be in touch shortly.
          </div>

          <form v-else @submit.prevent="submitForm" novalidate>
            <div class="field-row">
              <div class="field" :class="{ error: errors.name }">
                <label>Full Name</label>
                <input v-model="form.name" type="text" placeholder="Maria Santos" />
                <span v-if="errors.name" class="err-msg">{{ errors.name }}</span>
              </div>
              <div class="field" :class="{ error: errors.email }">
                <label>Work Email</label>
                <input v-model="form.email" type="email" placeholder="maria@restaurant.com" />
                <span v-if="errors.email" class="err-msg">{{ errors.email }}</span>
              </div>
            </div>

            <div class="field-row">
              <div class="field" :class="{ error: errors.business }">
                <label>Business Name</label>
                <input v-model="form.business" type="text" placeholder="Fuego Group" />
                <span v-if="errors.business" class="err-msg">{{ errors.business }}</span>
              </div>
              <div class="field">
                <label>Industry</label>
                <select v-model="form.industry">
                  <option value="" disabled>Select your industry</option>
                  <option v-for="opt in industryOptions" :key="opt" :value="opt">{{ opt }}</option>
                </select>
              </div>
            </div>

            <div class="field">
              <label>Number of Locations</label>
              <div class="radio-group">
                <label
                  v-for="opt in locationOptions"
                  :key="opt"
                  class="radio-opt"
                  :class="{ selected: form.locations === opt }"
                >
                  <input type="radio" v-model="form.locations" :value="opt" />
                  {{ opt }}
                </label>
              </div>
            </div>

            <div class="field">
              <label>Message (optional)</label>
              <textarea v-model="form.message" rows="4" placeholder="Tell us about your current setup or any specific needs…"></textarea>
            </div>

            <button type="submit" class="btn-primary submit-btn" :disabled="submitting">
              {{ submitting ? 'Sending…' : 'Book My Demo →' }}
            </button>
          </form>
        </div>

        <!-- Info Panel -->
        <div class="info-panel fade-up">
          <div class="info-block">
            <div class="info-icon">📞</div>
            <h3>Call Us</h3>
            <p>+1 (800) 769-6664<br/><span>Mon – Fri, 9am – 6pm EST</span></p>
          </div>
          <div class="info-block">
            <div class="info-icon">✉️</div>
            <h3>Email</h3>
            <p>hello@posomni.com<br/><span>We reply within 4 hours</span></p>
          </div>
          <div class="info-block">
            <div class="info-icon">💬</div>
            <h3>Live Chat</h3>
            <p>Available in-app<br/><span>24/7 with real humans</span></p>
          </div>

          <div class="trust-block">
            <p class="trust-title">Trusted by 50,000+ businesses</p>
            <div class="trust-avatars">
              <div
                v-for="(t, i) in trustAvatars"
                :key="i"
                class="trust-avatar"
                :style="{ background: t.color }"
              >{{ t.initial }}</div>
            </div>
            <p class="trust-quote">"Setup took 20 minutes and we were live the same day." — James O.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useScrollAnimation } from '../controllers/index.js'
import { useContactController } from '../controllers/index.js'

useScrollAnimation()

const { form, errors, submitting, formSuccess, submitForm, industryOptions, locationOptions } = useContactController()

const trustAvatars = [
  { initial: 'M', color: 'linear-gradient(135deg,#7C3AED,#FF4F5E)' },
  { initial: 'J', color: 'linear-gradient(135deg,#FF4F5E,#FFD23F)' },
  { initial: 'L', color: 'linear-gradient(135deg,#FFD23F,#7C3AED)' },
  { initial: 'A', color: 'linear-gradient(135deg,#7C3AED,#FFD23F)' },
]
</script>

<style scoped>
.page-wrapper { padding-top: 72px; }

.page-hero {
  background: var(--dark); padding: 5rem 5% 4rem;
  text-align: center; position: relative; overflow: hidden;
}
.page-hero::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse 70% 60% at 50% 0%, rgba(124,58,237,.3) 0%, transparent 70%);
  pointer-events: none;
}
.page-hero-inner { position: relative; max-width: 560px; margin: 0 auto; }
.page-hero .section-tag { color: #C4B5FD; margin-bottom: .8rem; }
.page-hero h1 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800; color: #fff; letter-spacing: -0.04em;
  line-height: 1.1; margin-bottom: 1rem;
}
.page-hero .accent { color: var(--yellow); }
.page-hero p { color: rgba(255,255,255,.6); font-size: 1rem; }

/* Contact body */
.contact-body { padding: 5rem 5%; background: var(--lavender); }
.container { max-width: 1000px; margin: 0 auto; }
.contact-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 2.5rem; align-items: start; }

/* Form */
.form-card {
  background: #fff; border-radius: 24px; padding: 2.5rem;
  border: 1px solid #EDE9FF;
}
.form-card h2 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem; font-weight: 800; margin-bottom: .4rem; letter-spacing: -0.02em;
}
.form-sub { color: var(--gray); font-size: .9rem; margin-bottom: 1.8rem; }

.success-banner {
  background: #F0FDF4; border: 1px solid #86EFAC;
  border-radius: 12px; padding: 1.2rem 1.5rem;
  color: #166534; font-weight: 600;
}

.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

.field { display: flex; flex-direction: column; margin-bottom: 1.2rem; }
.field label { font-size: .82rem; font-weight: 600; color: var(--indigo); margin-bottom: .4rem; }
.field input, .field select, .field textarea {
  padding: .75rem 1rem; border-radius: 10px;
  border: 1.5px solid #DDD6FE; font-size: .9rem;
  font-family: 'Inter', sans-serif; outline: none;
  transition: border-color .2s; color: var(--indigo);
  background: #fff;
}
.field input:focus, .field select:focus, .field textarea:focus { border-color: var(--violet); }
.field.error input, .field.error select { border-color: var(--coral); }
.err-msg { font-size: .78rem; color: var(--coral); margin-top: .3rem; }

.radio-group { display: flex; flex-wrap: wrap; gap: .6rem; }
.radio-opt {
  display: flex; align-items: center; gap: .4rem;
  padding: .45rem .9rem; border-radius: 50px;
  border: 1.5px solid #DDD6FE; font-size: .85rem;
  cursor: pointer; transition: all .2s;
}
.radio-opt input { display: none; }
.radio-opt.selected { border-color: var(--violet); background: #F5F3FF; color: var(--violet); font-weight: 600; }

.submit-btn { width: 100%; text-align: center; margin-top: .5rem; }
.submit-btn:disabled { opacity: .6; cursor: not-allowed; transform: none; }

/* Info panel */
.info-panel { display: flex; flex-direction: column; gap: 1.2rem; }
.info-block {
  background: #fff; border-radius: 16px; padding: 1.4rem;
  border: 1px solid #EDE9FF;
}
.info-icon { font-size: 1.4rem; margin-bottom: .5rem; }
.info-block h3 { font-family: 'Space Grotesk', sans-serif; font-size: 1rem; font-weight: 700; margin-bottom: .3rem; }
.info-block p { font-size: .88rem; color: var(--gray); line-height: 1.6; }
.info-block p span { font-size: .8rem; }

.trust-block { background: var(--indigo); border-radius: 16px; padding: 1.5rem; }
.trust-title { color: rgba(255,255,255,.6); font-size: .8rem; font-weight: 600; text-transform: uppercase; letter-spacing: .05em; margin-bottom: .8rem; }
.trust-avatars { display: flex; margin-bottom: .8rem; }
.trust-avatar {
  width: 34px; height: 34px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; color: #fff; font-size: .85rem;
  margin-right: -8px; border: 2px solid var(--indigo);
}
.trust-quote { font-size: .82rem; color: rgba(255,255,255,.6); font-style: italic; margin-top: .8rem; }

@media (max-width: 768px) {
  .contact-grid { grid-template-columns: 1fr; }
  .field-row { grid-template-columns: 1fr; }
}
</style>
