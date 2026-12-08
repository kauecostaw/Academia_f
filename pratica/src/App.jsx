
import { useState } from "react";
import Inicio from "./components/Inicio";
import Form from "./components/Form";
import Painel from "./components/Painel";
import Login from "./components/Login";
import Alunos from "./components/Alunos";
import Treinos from "./components/Treinos";
import DetalheTreino from "./components/DetalheTreino";
import MeuPlano from "./components/MeuPlano";
import Historico from "./components/Historico";
import AvaliacaoFisica from "./components/AvaliacaoFisica";
import TreinoConcluido from "./components/TreinoConcluido";
import Perfil from "./components/Perfil";

import "./App.css";

function App() {
  const [pagina, setPagina] = useState("inicio");

  return (
    <div>

      {pagina === "inicio" && (
        <Inicio
          onEntrar={() => setPagina("login")}
          onCriarConta={() => setPagina("form")}
        />
      )}

      {pagina === "form" && (
        <Form onVoltar={() => setPagina("inicio")} />
      )}

      {pagina === "login" && (
        <Login onVoltar={() => setPagina("inicio")}
        onEntrar={() => setPagina("painel")} />
      )}

      {pagina === "painel" && (
        <Painel onNavegar={setPagina}/>
      )}

      {pagina === "alunos" && (
        <Alunos />
      )}

{pagina === "treinos" && (
  <Treinos
    onDetalhes={() => setPagina("detalheTreino")}
    onVoltar={() => setPagina("painel")}
  />
)}

{pagina === "detalheTreino" && (
  <DetalheTreino
    onVoltar={() => setPagina("treinos")}
    onConcluir={() => setPagina("concluido")}
  />
)}

{pagina === "concluido" && (
  <TreinoConcluido
    onVoltar={() => setPagina("treinos")}
  />
)}

{pagina === "avaliacao" && (
  <AvaliacaoFisica onVoltar={() => setPagina("painel")} />
)}

{pagina === "plano" && (
  <MeuPlano onVoltar={() => setPagina("painel")} />
)}

{pagina === "historico" && (
  <Historico onVoltar={() => setPagina("painel")} />
)}

{pagina === "perfil" && (
  <Perfil onVoltar={() => setPagina("painel")} />
)}


    </div>
  );
}

export default App;
