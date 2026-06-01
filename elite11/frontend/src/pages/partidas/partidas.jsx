import { useState } from "react";
import "./partidas.css";

function Partidas() {
  const [adversario, setAdversario] = useState("");
  const [gols, setGols] = useState("");
  const [assistencias, setAssistencias] = useState("");
  const [resultado, setResultado] = useState("");

  const partidas =
    JSON.parse(localStorage.getItem("partidas")) || [];

  function registrarPartida() {
    if (!adversario || !resultado) {
      alert("Preencha os campos obrigatórios.");
      return;
    }

    const novaPartida = {
      adversario,
      gols: Number(gols) || 0,
      assistencias: Number(assistencias) || 0,
      resultado,
      data: new Date().toLocaleDateString("pt-BR"),
    };

    const partidasSalvas =
      JSON.parse(localStorage.getItem("partidas")) || [];

    partidasSalvas.push(novaPartida);

    localStorage.setItem(
      "partidas",
      JSON.stringify(partidasSalvas)
    );

    window.location.reload();
  }

  function excluirPartida(index) {
    const partidasSalvas =
      JSON.parse(localStorage.getItem("partidas")) || [];

    partidasSalvas.splice(index, 1);

    localStorage.setItem(
      "partidas",
      JSON.stringify(partidasSalvas)
    );

    window.location.reload();
  }

  return (
    <div className="partidas-container">

      <h1>⚽ Registrar Partida</h1>

      <div className="form-card">

        <input
          type="text"
          placeholder="Adversário"
          value={adversario}
          onChange={(e) =>
            setAdversario(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Gols"
          value={gols}
          onChange={(e) =>
            setGols(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Assistências"
          value={assistencias}
          onChange={(e) =>
            setAssistencias(e.target.value)
          }
        />

        <select
          value={resultado}
          onChange={(e) =>
            setResultado(e.target.value)
          }
        >
          <option value="">
            Resultado
          </option>

          <option value="Vitória">
            Vitória
          </option>

          <option value="Empate">
            Empate
          </option>

          <option value="Derrota">
            Derrota
          </option>
        </select>

        <button onClick={registrarPartida}>
          Registrar Partida
        </button>

      </div>

      <h2>📋 Histórico de Partidas</h2>

      <div className="partidas-grid">

        {partidas.length === 0 ? (
          <p className="sem-partidas">
            Nenhuma partida registrada.
          </p>
        ) : (
          partidas.map((partida, index) => (
            <div
              className="partida-card"
              key={index}
            >
              <h3>
                ⚔️ {partida.adversario}
              </h3>

              <p>
                ⚽ Gols:
                <strong>
                  {" "}
                  {partida.gols}
                </strong>
              </p>

              <p>
                🎯 Assistências:
                <strong>
                  {" "}
                  {partida.assistencias}
                </strong>
              </p>

              <p>
                {partida.resultado === "Vitória"
                  ? "🏆"
                  : partida.resultado === "Empate"
                  ? "🤝"
                  : "❌"}{" "}
                {partida.resultado}
              </p>

              <p>
                📅 {partida.data}
              </p>

              <button
                className="delete-btn"
                onClick={() =>
                  excluirPartida(index)
                }
              >
                🗑 Excluir
              </button>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Partidas;