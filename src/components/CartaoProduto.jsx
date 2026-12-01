export default function CartaoProduto({ produto, aoEditar, aoExcluir, desabilitado }) {
  return (
    <li className="cartao">
      <div>
        <span className="categoria">{produto.referencia}</span>
        <h3>{produto.descricao}</h3>
        <p>
          Preço: {produto.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} · Estoque: {produto.estoque}
        </p>
      </div>
      <div className="acoes">
        <button disabled={desabilitado} onClick={() => aoEditar(produto)}
          aria-label={`Editar: ${produto.descricao}`}>Editar</button>
        <button className="secundario" disabled={desabilitado} onClick={() => aoExcluir(produto.id)}
          aria-label={`Excluir: ${produto.descricao}`}>Excluir</button>
      </div>
    </li>
  );
}
