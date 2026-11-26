import type { Cadastro, ApiResponse } from '../models/Cadastro';

const BASE_URL = 'https://bu.furb.br/mcardoso/progWeb/apiRestAval.php/cadastro';

// 1. CONSULTAR (GET)
export async function consultarCadastro(id: number): Promise<Cadastro> {
  const response = await fetch(`${BASE_URL}/${id}`);
  return await response.json();
}

// 2. EXCLUIR (DELETE)
export async function excluirCadastro(id: number): Promise<ApiResponse> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE'
  });
  return await response.json();
}

// 3. ALTERAR (PUT)
export async function alterarCadastro(cadastro: Cadastro): Promise<ApiResponse> {
  const response = await fetch(`${BASE_URL}/${cadastro.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(cadastro) 
  });
  return await response.json();
}