<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';

const menuAberto = ref(false);

function alternarMenu() {
  menuAberto.value = !menuAberto.value;
}
</script>

<template>
  <nav class="sidebar-menu" :class="{ aberto: menuAberto }" id="menu-lateral">
    <button @click="alternarMenu" class="toggle-btn" type="button">
      {{ menuAberto ? '❮' : '❯' }}
    </button>
    <ul>
      <li>
        <RouterLink to="/">Início</RouterLink>
        <ul class="submenu">
          <li><a href="#">Visão Geral</a></li>
          <li><a href="#">Notícias</a></li>
        </ul>
      </li>
      <li>
        <a href="#">Serviços</a>
        <ul class="submenu">
          <li><a href="#">Consultoria</a></li>
          <li><a href="#">Desenvolvimento</a></li>
        </ul>
      </li>
      <li><RouterLink to="/login">LOGIN</RouterLink></li>
      <li><RouterLink to="/cadastro">CADASTRO</RouterLink></li>
    </ul>
  </nav>
</template>