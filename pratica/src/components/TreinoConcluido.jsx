function TreinoConcluido({ onVoltar }) {
  return (
    <div className="treino-concluido">
      <h1>FORJA</h1>

      <h2>TREINO CONCLUÍDO!</h2>

      <p>Parabéns! Você concluiu seu treino de hoje.</p>

      <div className="resumo">
        <h3>RESUMO DO TREINO</h3>
        <p>Treino: A</p>
        <p>Exercícios: 4</p>
        <p>Status: Concluído</p>
      </div>

      <button onClick={onVoltar}>VOLTAR AOS TREINOS</button>
    </div>
  );
}

export default TreinoConcluido;