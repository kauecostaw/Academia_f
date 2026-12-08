
function Treinos({ onDetalhes, onVoltar }) {
  return (
    <div className="treinos">

      <h2>FORJA | TREINOS</h2>

      <div className="ficha">
        <button className="voltar" onClick={onVoltar}>← VOLTAR</button>
        <p>FICHA ATUAL</p>
        <h1>HIPERTROFIA - FASE 2</h1>
        <span>Selecione seu treino</span>
      </div>

      <h3>MEMBROS INFERIORES</h3>

      <div className="treino-card" onClick={onDetalhes}>
        <div className="info-treino">
          <h2>TREINO A</h2>
          <p>Quadríceps</p>
          <p>Posterior</p>
          <small>4 exercícios - Seg, Sáb</small>
        </div>

        <span>›</span>
      </div>

      <div className="treino-card">
        <div className="info-treino">
          <h2>TREINO C</h2>
          <p>Glúteo</p>
          <p>Perna</p>
          <small>5 exercícios - Qua</small>
        </div>
        <span>›</span>
      </div>

      <h3>MEMBROS SUPERIORES</h3>

      <div className="treino-card">
        <div className="info-treino">
          <h2>TREINO B</h2>
          <p>Peitoral</p>
          <p>Dorsal</p>
          <small>3 exercícios - Ter</small>
        </div>
        <span>›</span>
      </div>

      <div className="treino-card">
        <div className="info-treino">
          <h2>TREINO D</h2>
          <p>Ombro</p>
          <p>Bíceps e Tríceps</p>
          <small>4 exercícios - Qui</small>
        </div>
        <span>›</span>
      </div>

    </div>
  );
}

export default Treinos;
