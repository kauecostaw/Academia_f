
function Painel({ onNavegar }) {
  return (
    <div className="painel">

      <header className="painel-topo">
        <h2>FORJA</h2>
        <span>INÍCIO</span>
      </header>

      <div className="saudacao">
        <p>Olá,</p>
        <h1>MARIA!</h1>
        <p>Bem-vinda de volta.</p>
      </div>

      <div className="semana">
        <h3>SUA SEMANA</h3>
        <p>0/6 TREINOS</p>

        <div className="dias">
          <span>D</span>
          <span>S</span>
          <span>T</span>
          <span>Q</span>
          <span>Q</span>
          <span>S</span>
          <span>S</span>
        </div>
      </div>

      <h2>TREINO DE HOJE</h2>

      <div className="treino">
        <span>ATUAL</span>
        <h1>TREINO A</h1>
        <p>Quadríceps | Posterior</p>
        <p>4 exercícios - aproximadamente 48 min</p>

        <button onClick={() => onNavegar("treinos")}>
          VER TREINOS
        </button>
      </div>

      <h2>MINHA ÁREA</h2>

      <div className="opcoes-painel">
        <button onClick={() => onNavegar("plano")}>
          MEU PLANO
        </button>

        <button onClick={() => onNavegar("avaliacao")}>
          AVALIAÇÃO FÍSICA
        </button>

        <button onClick={() => onNavegar("historico")}>
          HISTÓRICO DE TREINOS
        </button>

        <button onClick={() => onNavegar("perfil")}>
          MEU PERFIL
        </button>
      </div>

      <h2>MOTIVAÇÃO</h2>

      <div className="motivacao">
        <h3>SEU ESFORÇO FAZ A DIFERENÇA!</h3>
        <p>Continue treinando e evoluindo todos os dias.</p>
      </div>

    </div>
  );
}

export default Painel;
