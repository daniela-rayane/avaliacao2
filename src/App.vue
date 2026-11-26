<script setup lang="ts">
import { RouterView } from 'vue-router';
import Cabecalho from './components/Cabecalho.vue';
import MenuLateral from './components/MenuLateral.vue';
import Rodape from './components/Rodape.vue';
</script>

<template>
  <Cabecalho />

  <div class="main-container">
    <MenuLateral />

    <main class="content-area">
      <RouterView />
    </main>
  </div>

  <Rodape />
</template>