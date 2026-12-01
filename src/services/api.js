const apiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');

async function requisitar(recurso, caminho, { method = 'GET', dados, signal } = {}) {
  if (!apiUrl) throw new Error('Configure VITE_API_URL no arquivo .env.');

  let resposta;
  try {
    resposta = await fetch(`${apiUrl}/${recurso}${caminho}`, {
      method,
      signal,
      headers: dados ? { 'Content-Type': 'application/json' } : undefined,
      body: dados ? JSON.stringify(dados) : undefined,
    });
  } catch {
    throw new Error('Não foi possível conectar à API. O monolito está rodando?');
  }

  if (!resposta.ok) throw new Error(`A API retornou HTTP ${resposta.status}.`);
  if (method !== 'DELETE') return resposta.json();
}

// Contatos: /api/contatos
export const listarContatos = signal => requisitar('contatos', '', { signal });
export const criarContato = dados => requisitar('contatos', '', { method: 'POST', dados });
export const atualizarContato = (id, dados) =>
  requisitar('contatos', `/${encodeURIComponent(id)}`, { method: 'PUT', dados });
export const excluirContato = id =>
  requisitar('contatos', `/${encodeURIComponent(id)}`, { method: 'DELETE' });

// Usuários: /api/usuarios
export const listarUsuarios = signal => requisitar('usuarios', '', { signal });
export const criarUsuario = dados => requisitar('usuarios', '', { method: 'POST', dados });
export const atualizarUsuario = (id, dados) =>
  requisitar('usuarios', `/${encodeURIComponent(id)}`, { method: 'PUT', dados });
export const excluirUsuario = id =>
  requisitar('usuarios', `/${encodeURIComponent(id)}`, { method: 'DELETE' });

// Produtos: /api/produtos
export const listarProdutos = signal => requisitar('produtos', '', { signal });
export const criarProduto = dados => requisitar('produtos', '', { method: 'POST', dados });
export const atualizarProduto = (id, dados) =>
  requisitar('produtos', `/${encodeURIComponent(id)}`, { method: 'PUT', dados });
export const excluirProduto = id =>
  requisitar('produtos', `/${encodeURIComponent(id)}`, { method: 'DELETE' });
