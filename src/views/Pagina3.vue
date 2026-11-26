<script setup lang="ts">
import { ref } from 'vue';

const tema = ref<'default' | 'custom'>('default');

function enviarFormulario() {
  alert('Formulário enviado com sucesso!');
}
</script>

<template>
  <section class="form-card full-form form-dark">
    <h2>Cadastro do Usuário</h2>

    <div class="theme-selector" style="margin: 15px 0;">
      <label>Estilo do Formulário: </label>
      <label style="margin-right: 10px;">
        <input type="radio" v-model="tema" value="default" /> Default
      </label>
      <label>
        <input type="radio" v-model="tema" value="custom" /> Custom
      </label>
    </div>

    <form @submit.prevent="enviarFormulario" id="user-form" :class="{ 'tema-custom': tema === 'custom' }">
      <div class="form-group">
        <label for="nome-completo">Nome Completo</label>
        <input type="text" id="nome-completo" name="nome-completo" required />
      </div>

      <div class="form-group">
        <label for="email">E-mail</label>
        <input type="email" id="email" name="email" required />
      </div>

      <div class="form-group">
        <label for="data-nascimento">Data de Nascimento</label>
        <input type="date" id="data-nascimento" name="data-nascimento" required />
      </div>

      <div class="form-group">
        <label>Gênero</label>
        <div class="options-inline">
          <label><input type="radio" name="genero" value="M" /> Masculino</label>
          <label><input type="radio" name="genero" value="F" /> Feminino</label>
          <label><input type="radio" name="genero" value="O" /> Outro</label>
        </div>
      </div>

      <div class="form-group">
        <label>Interesses</label>
        <div class="options-inline">
          <label><input type="checkbox" name="interesses" value="web" /> Desenvolvimento Web</label>
          <label><input type="checkbox" name="interesses" value="mobile" /> Aplicativos</label>
          <label><input type="checkbox" name="interesses" value="ia" /> Inteligência Artificial</label>
        </div>
      </div>

      <div class="form-group">
        <label for="cargo">Cargo Pretendido</label>
        <select id="cargo" name="cargo">
          <option value="dev">Desenvolvedor Software</option>
          <option value="designer">UI/UX Designer</option>
          <option value="pm">Gerente de Projetos</option>
        </select>
      </div>

      <button type="submit" class="btn-submit">Enviar Dados</button>
    </form>
  </section>
</template>

<style scoped>
.tema-custom label {
  font-family: 'Courier New', Georgia, serif;
}

.tema-custom input[type="text"],
.tema-custom input[type="email"],
.tema-custom input[type="date"],
.tema-custom select {
  background-color: #1e3a5f;
}
</style>