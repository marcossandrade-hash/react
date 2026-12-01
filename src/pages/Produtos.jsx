import { useEffect, useState } from 'react';
import FormularioProduto from '../components/FormularioProduto.jsx';
import CartaoProduto from '../components/CartaoProduto.jsx';
import { atualizarProduto, criarProduto, excluirProduto, listarProdutos } from '../services/api.js';

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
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
        const lista = await listarProdutos(controle.signal);
        if (!Array.isArray(lista)) throw new Error('A API deve retornar uma lista.');
        if (!controle.signal.aborted) setProdutos(lista);
      } catch (erro) {
        if (controle.signal.aborted) return;
        setFalhaLista(true);
        setAviso(`Não foi possível carregar os produtos. ${erro.message}`);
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
      const novo = await criarProduto(dados);
      setProdutos(atuais => [novo, ...atuais]);
    }, 'Não foi possível criar o produto.');
  }

  function atualizar(dados) {
    return salvar(async () => {
      const atualizado = await atualizarProduto(editando.id, dados);
      setProdutos(atuais => atuais.map(item => item.id === atualizado.id ? atualizado : item));
      setEditando(null);
    }, 'Não foi possível atualizar o produto.');
  }

  function excluir(id) {
    if (!window.confirm('Deseja realmente excluir este produto?')) return;
    return salvar(async () => {
      await excluirProduto(id);
      setProdutos(atuais => atuais.filter(item => item.id !== id));
      if (editando && editando.id === id) setEditando(null);
    }, 'Não foi possível excluir o produto.');
  }

  const visiveis = produtos
    .filter(item => item.descricao.toLocaleLowerCase('pt-BR')
      .includes(busca.trim().toLocaleLowerCase('pt-BR')))
    .sort((a, b) => a.descricao.localeCompare(b.descricao, 'pt-BR'));

  return (
    <>
      <section className="resumo" aria-label="Resumo dos produtos">
        <p><strong>{produtos.length}</strong> produtos</p>
      </section>
      {aviso && <p className="erro" role="status">{aviso}</p>}
      <div className="colunas">
        <FormularioProduto editando={editando} aoSalvar={editando ? atualizar : adicionar}
          aoCancelar={() => setEditando(null)} desabilitado={carregando || falhaLista || salvando} />
        <section className="painel" aria-labelledby="titulo-lista">
          <h2 id="titulo-lista">Lista de produtos</h2>
          <div>
            <label htmlFor="busca">Buscar pela descrição</label>
            <input id="busca" type="search" value={busca}
              onChange={e => setBusca(e.target.value)} placeholder="Digite para buscar" />
          </div>
          {carregando && <p role="status">Carregando produtos…</p>}
          {!carregando && !falhaLista && <p role="status">{visiveis.length} produto(s) encontrado(s).</p>}
          {!carregando && !falhaLista && (visiveis.length === 0 ? <p className="vazio">Nenhum produto encontrado. Cadastre um ou ajuste a busca.</p> : (
            <ul>{visiveis.map(produto => (
              <CartaoProduto key={produto.id} produto={produto}
                aoEditar={setEditando} aoExcluir={excluir} desabilitado={salvando} />
            ))}</ul>
          ))}
        </section>
      </div>
    </>
  );
}
