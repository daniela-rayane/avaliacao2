import { createRouter, createWebHistory } from 'vue-router';
import Pagina1 from '../views/Pagina1.vue';
import Pagina2 from '../views/Pagina2.vue';
import Pagina3 from '../views/Pagina3.vue';
import Pagina4 from '../views/Pagina4.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'inicio',
      component: Pagina1
    },
    {
      path: '/login',
      name: 'login',
      component: Pagina2
    },
    {
      path: '/perfil',
      name: 'perfil',
      component: Pagina3
    },
    {
      path: '/cadastro',
      name: 'cadastro',
      component: Pagina4
    }
  ]
});

export default router;