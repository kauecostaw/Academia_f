function AvaliacaoFisica({onVoltar}) {
  return (
    <div className="avaliacao">
      <h1>FORJA</h1>
      <h2>AVALIAÇÃO FÍSICA</h2>
      <button className="voltar" onClick={onVoltar}>← VOLTAR</button>

      <div className="dados-avaliacao">
        <h3>SEUS DADOS</h3>

        <p>Peso: 70 kg</p>
        <p>Altura: 1,75 m</p>
        <p>Idade: 20 anos</p>
        <p>Data: 08/12/2026</p>
      </div>

      <div className="dados-avaliacao">
        <h3>OBSERVAÇÕES</h3>
        <p>Avaliação registrada pelo instrutor.</p>
      </div>
    </div>
  );
}

export default AvaliacaoFisica;