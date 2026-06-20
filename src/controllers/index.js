// ─────────────────────────────────────────────
//  CONTROLLER LAYER — logic, state, side-effects
// ─────────────────────────────────────────────
import { ref, reactive, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { tickerItems } from '../models/index.js'

/**
 * useTickerController
 * Manages the live transaction ticker — duplicates items for seamless loop.
 */
export function useTickerController() {
  // Duplicate array so CSS loop has enough content to scroll seamlessly
  const allItems = [...tickerItems, ...tickerItems]
  return { allItems }
}

/**
 * useScrollAnimation
 * Observes elements with .fade-up class and toggles .visible on scroll-into-view.
 */
export function useScrollAnimation() {
  let observer = null
  const route = useRoute()

  // (Re)scan the DOM and observe any not-yet-tracked .fade-up / section elements.
  function scan() {
    if (!observer) return
    document.querySelectorAll('.fade-up, section').forEach((el) => observer.observe(el))
  }

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Stagger direct .fade-up children
            const children = entry.target.querySelectorAll('.fade-up')
            children.forEach((child, i) => {
              setTimeout(() => child.classList.add('visible'), i * 80)
            })
          }
        })
      },
      { threshold: 0.12 }
    )

    // Re-scan after the active view renders and on every route change, so
    // newly mounted .fade-up elements are always observed (and revealed).
    watch(
      () => route.fullPath,
      () => nextTick(scan),
      { immediate: true }
    )
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })
}

/**
 * useNavController
 * Handles mobile menu toggle and smooth-scroll link clicks.
 */
export function useNavController() {
  const mobileOpen = ref(false)

  function toggleMobile() {
    mobileOpen.value = !mobileOpen.value
  }

  function scrollTo(href) {
    mobileOpen.value = false
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return { mobileOpen, toggleMobile, scrollTo }
}

/**
 * useCtaController
 * Manages the email capture form in the CTA section.
 */
export function useCtaController() {
  const email = ref('')
  const submitted = ref(false)
  const error = ref('')

  function submit() {
    error.value = ''
    if (!email.value || !email.value.includes('@')) {
      error.value = 'Please enter a valid email address.'
      return
    }
    // In production: call your API here
    submitted.value = true
  }

  return { email, submitted, error, submit }
}

/**
 * useContactController
 * Manages the contact/demo request form state and validation.
 */
export function useContactController() {
  const form = reactive({
    name: '',
    email: '',
    business: '',
    industry: '',
    locations: '1',
    message: '',
  })

  const errors = reactive({})
  const submitting = ref(false)
  const formSuccess = ref(false)

  const industryOptions = [
    'Restaurant / Food & Beverage',
    'Retail',
    'Beauty & Wellness / Salon',
    'Fitness / Gym / Studio',
    'Café / Bar',
    'Events & Venues',
    'Other',
  ]

  const locationOptions = ['1', '2–5', '6–20', '20+']

  function validate() {
    Object.keys(errors).forEach(k => delete errors[k])
    if (!form.name.trim()) errors.name = 'Name is required.'
    if (!form.email.includes('@')) errors.email = 'Valid email required.'
    if (!form.business.trim()) errors.business = 'Business name is required.'
    return Object.keys(errors).length === 0
  }

  async function submitForm() {
    if (!validate()) return
    submitting.value = true
    // Simulate API call
    await new Promise(r => setTimeout(r, 800))
    submitting.value = false
    formSuccess.value = true
  }

  return { form, errors, submitting, formSuccess, submitForm, industryOptions, locationOptions }
}

/**
 * useSupportController
 * Manages the "Post your Problem" form modal and WhatsApp deep-links.
 */
export function useSupportController() {
  const modalOpen = ref(false)

  const form = reactive({
    name: '',
    email: '',
    topic: '',
    priority: 'Medium',
    message: '',
  })

  const errors = reactive({})
  const submitting = ref(false)
  const submitted = ref(false)

  function openForm() {
    submitted.value = false
    modalOpen.value = true
  }

  function closeForm() {
    modalOpen.value = false
  }

  function resetForm() {
    form.name = ''
    form.email = ''
    form.topic = ''
    form.priority = 'Medium'
    form.message = ''
    Object.keys(errors).forEach(k => delete errors[k])
    submitted.value = false
  }

  function validate() {
    Object.keys(errors).forEach(k => delete errors[k])
    if (!form.name.trim()) errors.name = 'Name is required.'
    if (!form.email.includes('@')) errors.email = 'Valid email required.'
    if (!form.message.trim()) errors.message = 'Please describe your problem.'
    return Object.keys(errors).length === 0
  }

  async function submitForm() {
    if (!validate()) return
    submitting.value = true
    // In production: POST to your support/ticketing API here
    await new Promise(r => setTimeout(r, 800))
    submitting.value = false
    submitted.value = true
  }

  /**
   * Opens WhatsApp with a pre-filled message in a new tab.
   * @param {string} number - international number, digits only
   * @param {string} [message]
   */
  function openWhatsApp(number, message = "Hi POS Omni team, I need some help.") {
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener')
  }

  return {
    modalOpen, form, errors, submitting, submitted,
    openForm, closeForm, resetForm, submitForm, openWhatsApp,
  }
}

