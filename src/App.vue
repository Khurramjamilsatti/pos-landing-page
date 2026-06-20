<template>
  <NavBar />
  <RouterView />
  <SiteFooter />
</template>

<script setup>
import NavBar     from './components/NavBar.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useScrollAnimation } from './controllers/index.js'

useScrollAnimation()
</script>
