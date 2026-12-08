
import { useState } from "react";

function Form({ onVoltar }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [sexo, setSexo] = useState("");
  const [plano, setPlano] = useState("mensal");

  function handleSubmit(event) {
    event.preventDefault();

    if (!sexo) {
      alert("Selecione seu sexo.");
      return;
    }

    const dados = {
      nome,
      email,
      telefone,
      sexo,
      plano,
      senha: event.target.senha.value
    };

    console.log(dados);

  }

  return (
    <div className="formulario">

      <div className="topo">
        <button type="button" onClick={onVoltar}>←</button>
        <h2> FORJA</h2>
      </div>

      <h1>CRIE SUA CONTA</h1>
      <p>Leva menos de um minuto.</p>

      <form className="campos" onSubmit={handleSubmit}>

        <label>NOME</label>
        <input
          type="text"
          placeholder="Seu nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <label>E-MAIL</label>
        <input
          type="email"
          placeholder="voce@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>TELEFONE</label>
        <input
          type="tel"
          placeholder="(84) 99999-9999"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        />

        <label>SEXO</label>
        <div className="sexo">
          {["Feminino", "Masculino", "Outro"].map((opcao) => (
            <button
              key={opcao}
              type="button"
              className={sexo === opcao ? "selecionado" : ""}
              onClick={() => setSexo(opcao)}
            >
              {opcao}
            </button>
          ))}
        </div>

        <label>SENHA</label>
        <input
          name="senha"
          type="password"
          placeholder="Mínimo 6 caracteres"
          minLength={6}
          required
        />

        <label>PLANO</label>

        <div className="planos">

          <label className="plano">
            <input
              type="radio"
              name="plano"
              value="mensal"
              checked={plano === "mensal"}
              onChange={(e) => setPlano(e.target.value)}
            />
            <span>
              <strong>Musculação Mensal</strong>
              <small>1 mês</small>
            </span>
            <strong>R$ 119,90</strong>
          </label>

          <label className="plano">
            <input
              type="radio"
              name="plano"
              value="trimestral"
              checked={plano === "trimestral"}
              onChange={(e) => setPlano(e.target.value)}
            />
            <span>
              <strong>Musculação Trimestral</strong>
              <small>3 meses</small>
            </span>
            <strong>R$ 340,00</strong>
          </label>

          <label className="plano">
            <input
              type="radio"
              name="plano"
              value="anual"
              checked={plano === "anual"}
              onChange={(e) => setPlano(e.target.value)}
            />
            <span>
              <strong>Musculação Anual</strong>
              <small>12 meses</small>
            </span>
            <strong>R$ 1.020,00</strong>
          </label>

        </div>

        <button className="cadastrar" type="submit">
          CADASTRAR
        </button>

      </form>
    </div>
  );
}

export default Form;
