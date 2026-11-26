<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Cadastro } from '../models/Cadastro';
import {
  consultarCadastro,
  excluirCadastro,
  alterarCadastro
} from '../services/cadastroService';

const idConsulta = ref<number | null>(null);

const dadosConsultados = ref<Cadastro | null>(null);

const formEdicao = ref<Cadastro>({
  id: 0,
  nome: '',
  departamento: '',
  endereco: '',
  email: ''
});

const usuarioLogado = computed(() => localStorage.getItem('estaAutenticado') === 'true');

const statusResposta = ref<'Ok' | 'Erro' | ''>('');
const mensagemResposta = ref('');

async function handleConsultar() {
  if (!idConsulta.value) {
    alert('Por favor, informe um ID numérico para consultar.');
    return;
  }

  statusResposta.value = '';
  mensagemResposta.value = '';

  try {
    const resultado = await consultarCadastro(idConsulta.value);
    dadosConsultados.value = resultado;

    formEdicao.value = { ...resultado };
  } catch (erro) {
    dadosConsultados.value = null;
    statusResposta.value = 'Erro';
    mensagemResposta.value = 'Não foi possível consultar o ID informado.';
  }
}

async function handleExcluir() {
  if (!dadosConsultados.value) return;

  try {
    const resposta = await excluirCadastro(dadosConsultados.value.id);
    statusResposta.value = resposta.status === 'Ok' ? 'Ok' : 'Erro';
    mensagemResposta.value = resposta.mensagem;

    if (resposta.status === 'Ok') {
      dadosConsultados.value = null;
    }
  } catch (erro) {
    statusResposta.value = 'Erro';
    mensagemResposta.value = 'Erro ao tentar excluir o cadastro.';
  }
}

async function handleAlterar() {
  try {
    const resposta = await alterarCadastro(formEdicao.value);
    statusResposta.value = resposta.status === 'Ok' ? 'Ok' : 'Erro';
    mensagemResposta.value = resposta.mensagem;

    if (resposta.status === 'Ok') {
      dadosConsultados.value = { ...formEdicao.value };
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (erro) {
    statusResposta.value = 'Erro';
    mensagemResposta.value = 'Erro ao tentar alterar o cadastro.';
  }
}
</script>

<template>
  <section class="form-card full-form form-dark">
    <h2>Gerenciamento de Cadastro (API REST)</h2>
    <br />

    <form @submit.prevent="handleConsultar" class="consulta-box">
      <div class="form-group">
        <label for="id-consulta">ID do Cadastro:</label>
        <input
          v-model.number="idConsulta"
          type="number"
          id="id-consulta"
          placeholder="Ex: 1"
          required
        />
      </div>
      <button type="submit" class="btn-submit">Consultar</button>
    </form>

    <div
      v-if="mensagemResposta"
      :class="['alerta-api', statusResposta === 'Ok' ? 'fundo-verde' : 'fundo-vermelho']"
    >
      <strong>{{ statusResposta }}:</strong> {{ mensagemResposta }}
    </div>

    <article v-if="dadosConsultados" class="resultado-consulta">
      <hr style="margin: 25px 0; border-color: #444;" />
      <h3>Dados Encontrados</h3>

      <table class="tabela-dados">
        <tbody>
          <tr>
            <th>ID:</th>
            <td>{{ dadosConsultados.id }}</td>
          </tr>
          <tr>
            <th>Nome:</th>
            <td>{{ dadosConsultados.nome }}</td>
          </tr>
          <tr>
            <th>Departamento:</th>
            <td>{{ dadosConsultados.departamento }}</td>
          </tr>
          <tr>
            <th>Endereço:</th>
            <td>{{ dadosConsultados.endereco }}</td>
          </tr>
          <tr>
            <th>E-mail:</th>
            <td>{{ dadosConsultados.email }}</td>
          </tr>
        </tbody>
      </table>

    <p v-if="!usuarioLogado" style="color: #ffb703; margin-top: 10px;">
        ⚠️ Faça <RouterLink to="/login" style="color: #60a5fa;">login</RouterLink> para habilitar a exclusão e a alteração de dados.
    </p>

    <button
        @click="handleExcluir"
        type="button"
        class="btn-excluir"
        :disabled="!usuarioLogado"
    >
      Exclusão
      </button>

      <hr style="margin: 25px 0; border-color: #444;" />
      <h3>Alterar Cadastro</h3>
      <br />

      <form @submit.prevent="handleAlterar">
        <div class="form-group">
          <label for="edit-id">ID:</label>
          <input v-model.number="formEdicao.id" type="number" id="edit-id" readonly />
        </div>

        <div class="form-group">
          <label for="edit-nome">Nome:</label>
          <input v-model="formEdicao.nome" type="text" id="edit-nome" required />
        </div>

        <div class="form-group">
          <label for="edit-departamento">Departamento:</label>
          <input v-model="formEdicao.departamento" type="text" id="edit-departamento" required />
        </div>

        <div class="form-group">
          <label for="edit-endereco">Endereço:</label>
          <input v-model="formEdicao.endereco" type="text" id="edit-endereco" required />
        </div>

        <div class="form-group">
          <label for="edit-email">E-mail:</label>
          <input v-model="formEdicao.email" type="email" id="edit-email" required />
        </div>

        <button
          type="submit"
          class="btn-submit"
          :disabled="!usuarioLogado"
        >
        Alterar
        </button>
      </form>
    </article>
  </section>
</template>

<style scoped>
.tabela-dados {
  width: 100%;
  border-collapse: collapse;
  margin: 15px 0;
  text-align: left;
}

.tabela-dados th,
.tabela-dados td {
  padding: 10px;
  border-bottom: 1px solid #444;
}

.tabela-dados th {
  width: 35%;
  color: #a0aec0;
}

.btn-excluir {
  width: 100%;
  background-color: #e60023;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
}

.btn-excluir:hover {
  background-color: #b8001c;
}

button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.alerta-api {
  margin-top: 20px;
  padding: 15px;
  border-radius: 8px;
  color: #ffffff;
  font-weight: bold;
  text-align: center;
}

.fundo-verde {
  background-color: #198754;
}

.fundo-vermelho {
  background-color: #dc3545;
}
</style>