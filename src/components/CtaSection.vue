<template>
  <section class="cta-section" id="cta">
    <h2 class="">Ready to run your business at <span>full speed?</span></h2>
    <p class="">Join 50,000+ businesses. Set up in under 10 minutes.</p>

    <div class="cta-input-row">
      <template v-if="!submitted">
        <input
          v-model="email"
          type="email"
          class="cta-input"
          placeholder="Your work email"
          @keyup.enter="submit"
        />
        <button class="btn-primary" @click="submit">Start Free Trial →</button>
      </template>
      <div v-else class="success-msg">
        🎉 You're in! We'll be in touch shortly.
      </div>
    </div>
    <p v-if="error" class="error-msg">{{ error }}</p>
  </section>
</template>

<script setup>
import { useCtaController } from '../controllers/index.js'
const { email, submitted, error, submit } = useCtaController()
</script>

<style scoped>
.cta-section {
  padding: 7rem 5%;
  background: var(--dark);
  text-align: center; position: relative; overflow: hidden;
}
.cta-section::before {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 60% 60% at 50% 50%, rgba(124,58,237,.3) 0%, transparent 70%);
  pointer-events: none;
}

h2 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800;
  color: #fff; letter-spacing: -0.04em; line-height: 1.1;
  max-width: 18ch; margin: 0 auto 1.2rem; position: relative;
}
h2 span { color: var(--yellow); }

p {
  color: rgba(255,255,255,.6); font-size: 1rem; margin-bottom: 2.5rem;
  position: relative;
}

.cta-input-row {
  display: flex; justify-content: center; gap: .8rem; flex-wrap: wrap;
  position: relative;
}
.cta-input {
  padding: .85rem 1.4rem; border-radius: 50px;
  border: 2px solid rgba(255,255,255,.15);
  background: rgba(255,255,255,.07); color: #fff;
  font-size: .95rem; width: 260px; outline: none;
  transition: border-color .2s;
  font-family: 'Inter', sans-serif;
}
.cta-input::placeholder { color: rgba(255,255,255,.35); }
.cta-input:focus { border-color: var(--violet); }

.success-msg {
  color: var(--yellow); font-size: 1.1rem; font-weight: 600;
  padding: .85rem 1.4rem;
}
.error-msg {
  color: var(--coral); font-size: .85rem;
  margin-top: .8rem; margin-bottom: 0; position: relative;
}
</style>
