export default function CartaoUsuario({ usuario, aoEditar, aoExcluir, desabilitado }) {
  return (
    <li className="cartao">
      <div>
        <span className="categoria">{usuario.email}</span>
        <h3>{usuario.nome}</h3>
      </div>
      <div className="acoes">
        <button disabled={desabilitado} onClick={() => aoEditar(usuario)}
          aria-label={`Editar: ${usuario.nome}`}>Editar</button>
        <button className="secundario" disabled={desabilitado} onClick={() => aoExcluir(usuario.id)}
          aria-label={`Excluir: ${usuario.nome}`}>Excluir</button>
      </div>
    </li>
  );
}
