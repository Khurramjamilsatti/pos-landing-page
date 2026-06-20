<template>
  <footer>
    <div class="footer-logo">POS <span>OMNI</span></div>
    <p>© 2025 POS Omni. All rights reserved.</p>
    <div class="footer-links">
      <router-link to="/privacy">Privacy</router-link>
      <router-link to="/terms">Terms</router-link>
      <router-link to="/support">Support</router-link>
      <router-link to="/status">Status</router-link>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: var(--indigo); color: rgba(255,255,255,.5);
  padding: 3rem 5%;
  display: flex; justify-content: space-between; align-items: center;
  flex-wrap: wrap; gap: 1rem;
}
.footer-logo {
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 800; font-size: 1.2rem; color: #fff;
}
.footer-logo span { color: var(--yellow); }
footer p { font-size: .82rem; }

.footer-links { display: flex; gap: 1.5rem; }
.footer-links a { color: rgba(255,255,255,.45); text-decoration: none; font-size: .82rem; transition: color .2s; }
.footer-links a:hover { color: var(--yellow); }
</style>
