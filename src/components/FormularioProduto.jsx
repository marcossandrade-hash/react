import { useEffect, useState } from 'react';

export default function FormularioProduto({ editando, aoSalvar, aoCancelar, desabilitado }) {
  const [referencia, setReferencia] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [estoque, setEstoque] = useState('');
  const [erro, setErro] = useState('');

  // Quando o usuário clica em "Editar", preenche os campos com os dados do produto.
  useEffect(() => {
    setReferencia(editando ? editando.referencia : '');
    setDescricao(editando ? editando.descricao : '');
    setPreco(editando ? String(editando.preco) : '');
    setEstoque(editando ? String(editando.estoque) : '');
    setErro('');
  }, [editando]);

  async function enviar(evento) {
    evento.preventDefault();
    if (desabilitado) return;
    if (referencia.trim() === '' || descricao.trim() === '' || preco === '' || estoque === '') {
      setErro('Preencha referência, descrição, preço e estoque.');
      return;
    }
    setErro('');
    const salvou = await aoSalvar({
      referencia: referencia.trim(),
      descricao: descricao.trim(),
      preco: Number(preco),     // o input devolve texto; a API espera número
      estoque: Number(estoque),
    });
    if (salvou && !editando) {
      setReferencia('');
      setDescricao('');
      setPreco('');
      setEstoque('');
    }
  }

  return (
    <form onSubmit={enviar} className="painel">
      <h2>{editando ? 'Editar produto' : 'Novo produto'}</h2>
      <label htmlFor="referencia">Referência</label>
      <input id="referencia" value={referencia} onChange={e => setReferencia(e.target.value)}
        maxLength={100} required disabled={desabilitado} aria-invalid={Boolean(erro)}
        aria-describedby={erro ? 'erro-formulario' : undefined} />
      <label htmlFor="descricao">Descrição</label>
      <input id="descricao" value={descricao} onChange={e => setDescricao(e.target.value)}
        maxLength={200} required disabled={desabilitado} />
      <label htmlFor="preco">Preço</label>
      <input id="preco" type="number" min="0" step="0.01" value={preco}
        onChange={e => setPreco(e.target.value)} required disabled={desabilitado} />
      <label htmlFor="estoque">Estoque</label>
      <input id="estoque" type="number" min="0" step="1" value={estoque}
        onChange={e => setEstoque(e.target.value)} required disabled={desabilitado} />
      {erro && <p id="erro-formulario" className="erro" role="alert">{erro}</p>}
      <div className="acoes">
        <button type="submit" disabled={desabilitado}>
          {editando ? 'Salvar alterações' : 'Adicionar produto'}
        </button>
        {editando && (
          <button type="button" className="secundario" disabled={desabilitado} onClick={aoCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  );
}
