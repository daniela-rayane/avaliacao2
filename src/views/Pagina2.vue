<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const login = ref('');
const senha = ref('');

onMounted(() => {
  document.body.classList.add('bg-login');
});

onUnmounted(() => {
  document.body.classList.remove('bg-login');
});

function autenticar() {
  if (login.value.trim() === '' || senha.value.trim() === '') {
    alert('Por favor, preencha todos os campos para autenticar!');
  } else if (senha.value.length < 5) {
    alert('A senha deve ter no mínimo 5 caracteres!');
  } else {
    localStorage.setItem('nomeUsuario', login.value);
    localStorage.setItem('estaAutenticado', 'true');
    router.push('/');
  }
}
</script>

<template>
  <form @submit.prevent="autenticar" id="login-form" class="form-card" autocomplete="off">
    <h2>Login do Usuário</h2>
    <br />

    <label for="login">Login:</label>
    <input
      v-model="login"
      type="text"
      name="login"
      placeholder="Ex: joao_silva"
      id="login"
      maxlength="30"
      required
    />
    <br />

    <label for="senha">Senha:</label>
    <input
      v-model="senha"
      type="password"
      name="senha"
      placeholder="Informe a senha"
      id="senha"
      minlength="5"
      required
      autocomplete="new-password"
    />
    <br />

    <button type="submit" class="btn-submit" id="btn-login">Autenticar</button>
  </form>
</template>