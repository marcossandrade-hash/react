import { useEffect, useState } from 'react';
import FormularioUsuario from '../components/FormularioUsuario.jsx';
import CartaoUsuario from '../components/CartaoUsuario.jsx';
import { atualizarUsuario, criarUsuario, excluirUsuario, listarUsuarios } from '../services/api.js';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [falhaLista, setFalhaLista] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [busca, setBusca] = useState('');
  const [editando, setEditando] = useState(null);
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    const controle = new AbortController();
    async function carregar() {
      try {
        const lista = await listarUsuarios(controle.signal);
        if (!Array.isArray(lista)) throw new Error('A API deve retornar uma lista.');
        if (!controle.signal.aborted) setUsuarios(lista);
      } catch (erro) {
        if (controle.signal.aborted) return;
        setFalhaLista(true);
        setAviso(`Não foi possível carregar os usuários. ${erro.message}`);
      } finally {
        if (!controle.signal.aborted) setCarregando(false);
      }
    }
    carregar();
    return () => controle.abort();
  }, []);

  async function salvar(acao, mensagem) {
    if (carregando || falhaLista || salvando) return false;
    setSalvando(true);
    setAviso('');
    try {
      await acao();
      return true;
    } catch (erro) {
      setAviso(`${mensagem} ${erro.message}`);
      return false;
    } finally {
      setSalvando(false);
    }
  }

  function adicionar(dados) {
    return salvar(async () => {
      const novo = await criarUsuario(dados);
      setUsuarios(atuais => [novo, ...atuais]);
    }, 'Não foi possível criar o usuário.');
  }

  function atualizar(dados) {
    return salvar(async () => {
      const atualizado = await atualizarUsuario(editando.id, dados);
      setUsuarios(atuais => atuais.map(item => item.id === atualizado.id ? atualizado : item));
      setEditando(null);
    }, 'Não foi possível atualizar o usuário.');
  }

  function excluir(id) {
    if (!window.confirm('Deseja realmente excluir este usuário?')) return;
    return salvar(async () => {
      await excluirUsuario(id);
      setUsuarios(atuais => atuais.filter(item => item.id !== id));
      if (editando && editando.id === id) setEditando(null);
    }, 'Não foi possível excluir o usuário.');
  }

  const visiveis = usuarios
    .filter(item => item.nome.toLocaleLowerCase('pt-BR')
      .includes(busca.trim().toLocaleLowerCase('pt-BR')))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  return (
    <>
      <section className="resumo" aria-label="Resumo dos usuários">
        <p><strong>{usuarios.length}</strong> usuários</p>
      </section>
      {aviso && <p className="erro" role="status">{aviso}</p>}
      <div className="colunas">
        <FormularioUsuario editando={editando} aoSalvar={editando ? atualizar : adicionar}
          aoCancelar={() => setEditando(null)} desabilitado={carregando || falhaLista || salvando} />
        <section className="painel" aria-labelledby="titulo-lista">
          <h2 id="titulo-lista">Lista de usuários</h2>
          <div>
            <label htmlFor="busca">Buscar pelo nome</label>
            <input id="busca" type="search" value={busca}
              onChange={e => setBusca(e.target.value)} placeholder="Digite para buscar" />
          </div>
          {carregando && <p role="status">Carregando usuários…</p>}
          {!carregando && !falhaLista && <p role="status">{visiveis.length} usuário(s) encontrado(s).</p>}
          {!carregando && !falhaLista && (visiveis.length === 0 ? <p className="vazio">Nenhum usuário encontrado. Cadastre um ou ajuste a busca.</p> : (
            <ul>{visiveis.map(usuario => (
              <CartaoUsuario key={usuario.id} usuario={usuario}
                aoEditar={setEditando} aoExcluir={excluir} desabilitado={salvando} />
            ))}</ul>
          ))}
        </section>
      </div>
    </>
  );
}
