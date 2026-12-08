function Historico({ onVoltar }) {
  const treinos = [
    { nome: "Treino A", data: "05/12/2026", status: "Concluído" },
    { nome: "Treino B", data: "06/12/2026", status: "Concluído" },
    { nome: "Treino C", data: "07/12/2026", status: "Concluído" }
  ];

  return (
    <div className="historico">
      <h1>FORJA</h1>
      <h2>HISTÓRICO DE TREINOS</h2>
      <button className="voltar" onClick={onVoltar}>← VOLTAR</button>

      {treinos.map((treino, index) => (
        <div className="historico-card" key={index}>
          <h3>{treino.nome}</h3>
          <p>Data: {treino.data}</p>
          <p>Status: {treino.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Historico;