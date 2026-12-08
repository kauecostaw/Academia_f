function MeuPlano({onVoltar}) {
  return (

    <div className="meu-plano">

      <h1>FORJA</h1>
      <h2>MEU PLANO</h2>
            <button className="voltar" onClick={onVoltar}>← VOLTAR</button>

      <div className="plano-atual">
        <p>PLANO ATUAL</p>
        <h2>HIPERTROFIA</h2>
        <h1>R$ 89,90</h1>
        <p>Por mês</p>
      </div>

      <div className="informacoes-plano">
        <h3>INFORMAÇÕES</h3>
        <p>Início: 01/12/2026</p>
        <p>Renovação: 01/01/2027</p>
        <p>Status: Ativo</p>
      </div>

      <div className="informacoes-plano">
        <h3>BENEFÍCIOS</h3>
        <p>Acesso à academia</p>
        <p>Treinos personalizados</p>
        <p>Acompanhamento profissional</p>
      </div>
    </div>
  );
}

export default MeuPlano; 