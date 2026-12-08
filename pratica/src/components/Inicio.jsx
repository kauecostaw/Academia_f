function Inicio({ onEntrar, onCriarConta }) {
  return (
    <div className="inicio">

      <h2> FORJA</h2>

      <div className="conteudo">
        <h4>APP DO ALUNO</h4>

        <h1>
          FORJE SUA
          <br />
          MELHOR
          <br />
          VERSÃO
        </h1>

        <p>Seus treinos, avaliações e plano na palma da mão.</p>

        <button className="entrar" onClick={onEntrar}>
  ENTRAR
</button>

        <button className="criar" onClick={onCriarConta}>
          CRIAR CONTA
        </button>
      </div>

    </div>
  );
}

export default Inicio;