<script setup lang="ts">
import { ref, watch } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const estaAutenticado = ref(false);
const nomeUsuario = ref('');

function verificarLogin() {
  const logado = localStorage.getItem('estaAutenticado');
  const nome = localStorage.getItem('nomeUsuario');

  if (logado === 'true' && nome) {
    estaAutenticado.value = true;
    nomeUsuario.value = nome;
  } else {
    estaAutenticado.value = false;
    nomeUsuario.value = '';
  }
}

function sair() {
  const desejaSair = confirm('Tem certeza que deseja sair?');
  if (desejaSair) {
    localStorage.removeItem('estaAutenticado');
    localStorage.removeItem('nomeUsuario');
    estaAutenticado.value = false;
    nomeUsuario.value = '';
    router.push('/');
  }
}

watch(() => route.path, verificarLogin, { immediate: true });
</script>

<template>
  <header>
    <div class="header-logo">
      <RouterLink to="/">
        <img src="/media/logo.jpeg" alt="Logotipo TechSolutions" />
      </RouterLink>
    </div>

    <div id="area-usuario">
      <template v-if="estaAutenticado">
        <div class="pilula-usuario">
          <RouterLink to="/perfil">
            <img src="/media/fotoperfil1.jpg" alt="Foto do Usuário" class="foto-perfil" />
          </RouterLink>
          <span>{{ nomeUsuario }}</span>
        </div>
        <button
          @click="sair"
          type="button"
          style="padding: 8px 15px; background-color: #E60023; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 12px; transition: 0.3s;"
        >
          Sair
        </button>
      </template>

      <div v-else class="pilula-usuario">
        Usuário não autenticado
      </div>
    </div>
  </header>
</template>