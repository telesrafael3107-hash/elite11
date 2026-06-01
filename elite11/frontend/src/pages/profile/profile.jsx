import { useState, useEffect } from "react";
import "./profile.css";

function Profile() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [posicao, setPosicao] = useState("");
  const [time, setTime] = useState("");
  const [peDominante, setPeDominante] = useState("");

  useEffect(() => {
    const perfil = JSON.parse(localStorage.getItem("perfil")) || {};

    setNome(perfil.nome || "");
    setIdade(perfil.idade || "");
    setAltura(perfil.altura || "");
    setPeso(perfil.peso || "");
    setPosicao(perfil.posicao || "");
    setTime(perfil.time || "");
    setPeDominante(perfil.peDominante || "");
  }, []);

  function salvarPerfil() {
    const perfil = {
      nome,
      idade,
      altura,
      peso,
      posicao,
      time,
      peDominante
    };

    localStorage.setItem("perfil", JSON.stringify(perfil));
  }

  const partidas = JSON.parse(localStorage.getItem("partidas")) || [];

  const stats = {
    gols: partidas.reduce((t, p) => t + p.gols, 0),
    assistencias: partidas.reduce((t, p) => t + p.assistencias, 0),
    vitorias: partidas.filter(p => p.resultado === "Vitória").length,
    partidas: partidas.length
  };

  return (
    <div className="profile-page">

      {/* FORM */}
      <div className="profile-form">
        <h1>👤 DADOS DO JOGADOR</h1>

        <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
        <input placeholder="Idade" value={idade} onChange={e => setIdade(e.target.value)} />
        <input placeholder="Altura" value={altura} onChange={e => setAltura(e.target.value)} />
        <input placeholder="Peso" value={peso} onChange={e => setPeso(e.target.value)} />
        <input placeholder="Posição" value={posicao} onChange={e => setPosicao(e.target.value)} />
        <input placeholder="Pé dominante" value={peDominante} onChange={e => setPeDominante(e.target.value)} />
        <input placeholder="Clube" value={time} onChange={e => setTime(e.target.value)} />

        <button onClick={salvarPerfil}>
          Salvar identidade
        </button>
      </div>

      {/* PLAYER CARD */}
      <div className="player-card">

        <div className="avatar">
          ⚽
        </div>

        <h2>{nome || "Jogador desconhecido"}</h2>

        <p className="position">
          {posicao || "Sem posição definida"}
        </p>

        <div className="card-info">
          <span>🎂 {idade || "-"} anos</span>
          <span>📏 {altura || "-"}</span>
          <span>⚖️ {peso || "-"}</span>
          <span>👣 {peDominante || "-"}</span>
          <span>🏟️ {time || "-"}</span>
        </div>

        <div className="stats">
          <div>
            <strong>{stats.gols}</strong>
            <span>Gols</span>
          </div>

          <div>
            <strong>{stats.assistencias}</strong>
            <span>Assistências</span>
          </div>

          <div>
            <strong>{stats.vitorias}</strong>
            <span>Vitórias</span>
          </div>

          <div>
            <strong>{stats.partidas}</strong>
            <span>Partidas</span>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Profile;