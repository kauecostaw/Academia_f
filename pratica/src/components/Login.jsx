function Login({ onVoltar, onEntrar }) {
  return (
    <div className="formulario">
      <div className="topo">
        <button type="button" onClick={onVoltar}>←</button>
        <h2>FORJA</h2>
      </div>

      <h1>BEM-VINDO DE VOLTA</h1>
      <p>Entre para acessar seus treinos.</p>

      <form className="campos">
        <label>E-MAIL</label>
        <input
          type="email"
          placeholder="voce@email.com"
          required
        />

        <label>SENHA</label>
        <input
          type="password"
          placeholder="Sua senha"
          required
        />

        <button
          className="cadastrar"
          type="button"
          onClick={onEntrar}
        >
          ENTRAR
        </button>
      </form>
    </div>
  );
}

export default Login;