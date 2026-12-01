import { useEffect, useState } from 'react';
import FormularioContato from '../components/FormularioContato.jsx';
import CartaoContato from '../components/CartaoContato.jsx';
import { atualizarContato, criarContato, excluirContato, listarContatos } from '../services/api.js';

export default function Contatos() {
  const [contatos, setContatos] = useState([]);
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
        const lista = await listarContatos(controle.signal);
        if (!Array.isArray(lista)) throw new Error('A API deve retornar uma lista.');
        if (!controle.signal.aborted) setContatos(lista);
      } catch (erro) {
        if (controle.signal.aborted) return;
        setFalhaLista(true);
        setAviso(`Não foi possível carregar os contatos. ${erro.message}`);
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
      const novo = await criarContato(dados);
      setContatos(atuais => [novo, ...atuais]);
    }, 'Não foi possível criar o contato.');
  }

  function atualizar(dados) {
    return salvar(async () => {
      const atualizado = await atualizarContato(editando.id, dados);
      setContatos(atuais => atuais.map(item => item.id === atualizado.id ? atualizado : item));
      setEditando(null);
    }, 'Não foi possível atualizar o contato.');
  }

  function excluir(id) {
    if (!window.confirm('Deseja realmente excluir este contato?')) return;
    return salvar(async () => {
      await excluirContato(id);
      setContatos(atuais => atuais.filter(item => item.id !== id));
      if (editando && editando.id === id) setEditando(null);
    }, 'Não foi possível excluir o contato.');
  }

  const visiveis = contatos
    .filter(item => item.nome.toLocaleLowerCase('pt-BR')
      .includes(busca.trim().toLocaleLowerCase('pt-BR')))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  return (
    <>
      <section className="resumo" aria-label="Resumo dos contatos">
        <p><strong>{contatos.length}</strong> contatos</p>
      </section>
      {aviso && <p className="erro" role="status">{aviso}</p>}
      <div className="colunas">
        <FormularioContato editando={editando} aoSalvar={editando ? atualizar : adicionar}
          aoCancelar={() => setEditando(null)} desabilitado={carregando || falhaLista || salvando} />
        <section className="painel" aria-labelledby="titulo-lista">
          <h2 id="titulo-lista">Lista de contatos</h2>
          <div>
            <label htmlFor="busca">Buscar pelo nome</label>
            <input id="busca" type="search" value={busca}
              onChange={e => setBusca(e.target.value)} placeholder="Digite para buscar" />
          </div>
          {carregando && <p role="status">Carregando contatos…</p>}
          {!carregando && !falhaLista && <p role="status">{visiveis.length} contato(s) encontrado(s).</p>}
          {!carregando && !falhaLista && (visiveis.length === 0 ? <p className="vazio">Nenhum contato encontrado. Cadastre um ou ajuste a busca.</p> : (
            <ul>{visiveis.map(contato => (
              <CartaoContato key={contato.id} contato={contato}
                aoEditar={setEditando} aoExcluir={excluir} desabilitado={salvando} />
            ))}</ul>
          ))}
        </section>
      </div>
    </>
  );
}
