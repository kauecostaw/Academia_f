
import { useState } from "react";

function Alunos() {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("Todos");

  const alunos = [
    { nome: "Ana Beatriz", plano: "Black Anual", status: "Ativo" },
    { nome: "Bruno Teixeira", plano: "Musculação Mensal", status: "Vencido" },
    { nome: "Carla Mendes", plano: "Musculação Trimestral", status: "Cancelado" },
    { nome: "Diego Lima", plano: "Musculação Trimestral", status: "Ativo" },
    { nome: "Lucas Andrade", plano: "Musculação Mensal", status: "Vencendo" },
    { nome: "Maria Nogueira", plano: "Musculação Trimestral", status: "Ativo" },
    { nome: "Pedro Costa", plano: "Black Anual", status: "Ativo" }
  ];

  const filtrados = alunos.filter((aluno) => {
    const nome = aluno.nome.toLowerCase().includes(busca.toLowerCase());

    const situacao =
      filtro === "Todos" || aluno.status === filtro;

    return nome && situacao;
  });

  return (
    <div className="alunos">

      <h2>ALUNOS</h2>

      <input
        type="text"
        placeholder="Buscar por nome ou e-mail"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <div className="filtros">
        {["Todos", "Ativo", "Vencendo", "Vencido", "Cancelado"].map((item) => (
          <button
            key={item}
            className={filtro === item ? "ativo" : ""}
            onClick={() => setFiltro(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p>{filtrados.length} ALUNOS</p>

      {filtrados.map((aluno, index) => (
        <div className="aluno" key={index}>

          <div className="iniciais">
            {aluno.nome.split(" ").map((parte) => parte[0]).slice(0, 2).join("")}
          </div>

          <div className="dados-aluno">
            <strong>{aluno.nome}</strong>
            <span>{aluno.plano}</span>
            <small>Status: {aluno.status}</small>
          </div>

          <span>›</span>

        </div>
      ))}

      {filtrados.length === 0 && (
        <p>Nenhum aluno encontrado.</p>
      )}

    </div>
  );
}

export default Alunos;
