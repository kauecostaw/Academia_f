
function DetalheTreino({ onVoltar, onConcluir }) {

  const exercicios = [
    { nome: "Agachamento Livre", musculo: "Quadríceps", series: 4, repeticoes: 12, peso: "40 kg" },
    { nome: "Leg Press 45°", musculo: "Quadríceps", series: 4, repeticoes: 12, peso: "120 kg" },
    { nome: "Cadeira Extensora", musculo: "Quadríceps", series: 3, repeticoes: 10, peso: "30 kg" },
    { nome: "Stiff", musculo: "Posterior", series: 3, repeticoes: 10, peso: "40 kg" }
  ];

  return (
    <div className="detalhe-treino">

      <button onClick={onVoltar}>← VOLTAR</button>

      <h1>TREINO A</h1>
      <p>Quadríceps e Posterior</p>

      <h3>EXERCÍCIOS</h3>

      {exercicios.map((exercicio, index) => (
        <div className="exercicio" key={index}>

          <h3>{exercicio.nome}</h3>

          <p>{exercicio.musculo}</p>
          <p>{exercicio.series} séries</p>
          <p>{exercicio.repeticoes} repetições</p>
          <p>Peso: {exercicio.peso}</p>

        </div>
      ))}

      <button
        className="iniciar-treino"
        onClick={() => onConcluir()}
      >
        FINALIZAR TREINO
      </button>

    </div>
  );
}

export default DetalheTreino;
