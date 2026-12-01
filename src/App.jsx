import { useState } from 'react';
import Contatos from './pages/Contatos.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Produtos from './pages/Produtos.jsx';

export default function App() {
  const [pagina, setPagina] = useState('contatos');

  return (
    <main>
      <header>
        <p className="marca">NOVA ROMA · PROJETO DIDÁTICO</p>
        <h1>Monolito</h1>
        <p>Cadastros de contatos, usuários e produtos.</p>
      </header>
      <nav className="menu" aria-label="Cadastros">
        <button onClick={() => setPagina('contatos')}
          aria-current={pagina === 'contatos' ? 'page' : undefined}>Contatos</button>
        <button onClick={() => setPagina('usuarios')}
          aria-current={pagina === 'usuarios' ? 'page' : undefined}>Usuários</button>
        <button onClick={() => setPagina('produtos')}
          aria-current={pagina === 'produtos' ? 'page' : undefined}>Produtos</button>
      </nav>
      {pagina === 'contatos' && <Contatos />}
      {pagina === 'usuarios' && <Usuarios />}
      {pagina === 'produtos' && <Produtos />}
      <footer>Exemplo educacional · Dados gerenciados pela API do monolito.</footer>
    </main>
  );
}
