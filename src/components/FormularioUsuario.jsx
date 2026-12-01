import { useEffect, useState } from 'react';

export default function FormularioUsuario({ editando, aoSalvar, aoCancelar, desabilitado }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  // Quando o usuário clica em "Editar", preenche os campos com os dados do usuário.
  useEffect(() => {
    setNome(editando ? editando.nome : '');
    setEmail(editando ? editando.email : '');
    setSenha(editando ? editando.senha : '');
    setErro('');
  }, [editando]);

  async function enviar(evento) {
    evento.preventDefault();
    if (desabilitado) return;
    if (nome.trim() === '' || email.trim() === '' || senha === '') {
      setErro('Preencha nome, email e senha.');
      return;
    }
    setErro('');
    const salvou = await aoSalvar({ nome: nome.trim(), email: email.trim(), senha });
    if (salvou && !editando) {
      setNome('');
      setEmail('');
      setSenha('');
    }
  }

  return (
    <form onSubmit={enviar} className="painel">
      <h2>{editando ? 'Editar usuário' : 'Novo usuário'}</h2>
      <label htmlFor="nome">Nome</label>
      <input id="nome" value={nome} onChange={e => setNome(e.target.value)}
        maxLength={100} required disabled={desabilitado} aria-invalid={Boolean(erro)}
        aria-describedby={erro ? 'erro-formulario' : undefined} />
      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)}
        maxLength={200} required disabled={desabilitado} />
      <label htmlFor="senha">Senha</label>
      <input id="senha" type="password" value={senha} onChange={e => setSenha(e.target.value)}
        maxLength={100} required disabled={desabilitado} />
      {erro && <p id="erro-formulario" className="erro" role="alert">{erro}</p>}
      <div className="acoes">
        <button type="submit" disabled={desabilitado}>
          {editando ? 'Salvar alterações' : 'Adicionar usuário'}
        </button>
        {editando && (
          <button type="button" className="secundario" disabled={desabilitado} onClick={aoCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  );
}
