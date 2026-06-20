import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView       from '../views/HomeView.vue'
import IndustriesView from '../views/IndustriesView.vue'
import FeaturesView   from '../views/FeaturesView.vue'
import PricingView    from '../views/PricingView.vue'
import ContactView    from '../views/ContactView.vue'
import PrivacyView    from '../views/PrivacyView.vue'
import TermsView      from '../views/TermsView.vue'
import SupportView    from '../views/SupportView.vue'
import StatusView     from '../views/StatusView.vue'

const routes = [
  { path: '/',           name: 'Home',       component: HomeView       },
  { path: '/industries', name: 'Industries', component: IndustriesView },
  { path: '/features',   name: 'Features',   component: FeaturesView   },
  { path: '/pricing',    name: 'Pricing',    component: PricingView    },
  { path: '/contact',    name: 'Contact',    component: ContactView    },
  { path: '/privacy',    name: 'Privacy',    component: PrivacyView    },
  { path: '/terms',      name: 'Terms',      component: TermsView      },
  { path: '/support',    name: 'Support',    component: SupportView    },
  { path: '/status',     name: 'Status',     component: StatusView     },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})
