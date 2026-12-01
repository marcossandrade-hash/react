export default function CartaoContato({ contato, aoEditar, aoExcluir, desabilitado }) {
  return (
    <li className="cartao">
      <div>
        <span className="categoria">{contato.email}</span>
        <h3>{contato.nome}</h3>
        {contato.telefone && <p>{contato.telefone}</p>}
      </div>
      <div className="acoes">
        <button disabled={desabilitado} onClick={() => aoEditar(contato)}
          aria-label={`Editar: ${contato.nome}`}>Editar</button>
        <button className="secundario" disabled={desabilitado} onClick={() => aoExcluir(contato.id)}
          aria-label={`Excluir: ${contato.nome}`}>Excluir</button>
      </div>
    </li>
  );
}
