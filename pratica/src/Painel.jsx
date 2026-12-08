
function Painel() {
  return (
    <div className="painel">

      <header className="topo-painel">
        <h2>MN | INÍCIO</h2>
        <span>🔔</span>
      </header>

      <div className="saudacao">
        <p>Olá,</p>
        <h1>MARIA 👊</h1>
      </div>

      <div className="semana">
        <h4>SUA SEMANA</h4>
        <p>0/6 TREINOS</p>

        <div className="dias">
          <span>D</span>
          <span className="ativo">S</span>
          <span>T</span>
          <span>Q</span>
          <span>Q</span>
          <span>S</span>
          <span>S</span>
        </div>
      </div>

      <h2 className="titulo-treino">TREINO DE HOJE · SEGUNDA</h2>

      <div className="treino">
        <span className="atual">ATUAL</span>
        <h1>TREINO A</h1>
        <p>Quadríceps</p>
        <p>Posterior</p>
        <p>⏱ 48 min</p>
      </div>

    </div>
  );
}

export default Painel;
