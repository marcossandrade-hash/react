import { useEffect, useState } from 'react';

export default function FormularioContato({ editando, aoSalvar, aoCancelar, desabilitado }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [erro, setErro] = useState('');

  // Quando o usuário clica em "Editar", preenche os campos com os dados do contato.
  useEffect(() => {
    setNome(editando ? editando.nome : '');
    setEmail(editando ? editando.email || '' : '');
    setTelefone(editando ? editando.telefone || '' : '');
    setErro('');
  }, [editando]);

  async function enviar(evento) {
    evento.preventDefault();
    if (desabilitado) return;
    if (nome.trim() === '') {
      setErro('Informe o nome do contato.');
      return;
    }
    setErro('');
    const salvou = await aoSalvar({ nome: nome.trim(), email: email.trim(), telefone: telefone.trim() });
    if (salvou && !editando) {
      setNome('');
      setEmail('');
      setTelefone('');
    }
  }

  return (
    <form onSubmit={enviar} className="painel">
      <h2>{editando ? 'Editar contato' : 'Novo contato'}</h2>
      <label htmlFor="nome">Nome</label>
      <input id="nome" value={nome} onChange={e => setNome(e.target.value)}
        maxLength={100} required disabled={desabilitado} aria-invalid={Boolean(erro)}
        aria-describedby={erro ? 'erro-formulario' : undefined} />
      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)}
        maxLength={200} disabled={desabilitado} />
      <label htmlFor="telefone">Telefone</label>
      <input id="telefone" type="tel" value={telefone} onChange={e => setTelefone(e.target.value)}
        maxLength={20} disabled={desabilitado} />
      {erro && <p id="erro-formulario" className="erro" role="alert">{erro}</p>}
      <div className="acoes">
        <button type="submit" disabled={desabilitado}>
          {editando ? 'Salvar alterações' : 'Adicionar contato'}
        </button>
        {editando && (
          <button type="button" className="secundario" disabled={desabilitado} onClick={aoCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  );
}
