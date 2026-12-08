import { useState } from "react";

function Perfil({ onVoltar }) {
  const [editando, setEditando] = useState(false);
  const [nome, setNome] = useState("Maria Costa");
  const [email, setEmail] = useState("maria@email.com");
  const [telefone, setTelefone] = useState("(84) 99999-9999");

  return (
    <div className="perfil">
      <h1>FORJA</h1>
      <h2>MEU PERFIL</h2>

      <button className="voltar" onClick={onVoltar}>
        ← VOLTAR
      </button>

      <div className="dados-perfil">
        <h3>MEUS DADOS</h3>

        {editando ? (
          <>
            <label>Nome</label>
            <input value={nome} onChange={(e) => setNome(e.target.value)} />

            <label>E-mail</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} />

            <label>Telefone</label>
            <input value={telefone} onChange={(e) => setTelefone(e.target.value)} />

            <button onClick={() => setEditando(false)}>
              SALVAR ALTERAÇÕES
            </button>
          </>
        ) : (
          <>
            <p>Nome: {nome}</p>
            <p>E-mail: {email}</p>
            <p>Telefone: {telefone}</p>
            <p>Plano: Hipertrofia</p>

            <button onClick={() => setEditando(true)}>
              EDITAR PERFIL
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Perfil;