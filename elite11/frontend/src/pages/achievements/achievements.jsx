import "./achievements.css";

function Achievements() {
  const partidas = JSON.parse(localStorage.getItem("partidas")) || [];

  const totalPartidas = partidas.length;

  const totalGols = partidas.reduce(
    (total, partida) => total + partida.gols,
    0
  );

  const totalAssistencias = partidas.reduce(
    (total, partida) => total + partida.assistencias,
    0
  );

  const totalVitorias = partidas.filter(
    (p) => p.resultado === "Vitória"
  ).length;

  const totalDerrotas = partidas.filter(
    (p) => p.resultado === "Derrota"
  ).length;

  const totalEmpates = partidas.filter(
    (p) => p.resultado === "Empate"
  ).length;

  const partidasSemParticipacao = partidas.filter(
    (p) => p.gols === 0 && p.assistencias === 0
  ).length;

  const participacoesEmGol =
    totalGols + totalAssistencias;

  const conquistas = [
    {
      nome: "⚽ Primeiro Gol",
      descricao: "Marque 1 gol.",
      desbloqueada: totalGols >= 1,
      progresso: `${totalGols}/1`
    },
    {
      nome: "🎯 Garçom",
      descricao: "Faça 1 assistência.",
      desbloqueada: totalAssistencias >= 1,
      progresso: `${totalAssistencias}/1`
    },
    {
      nome: "🏆 Primeira Vitória",
      descricao: "Vença sua primeira partida.",
      desbloqueada: totalVitorias >= 1,
      progresso: `${totalVitorias}/1`
    },
    {
      nome: "📅 Estreante",
      descricao: "Jogue 1 partida.",
      desbloqueada: totalPartidas >= 1,
      progresso: `${totalPartidas}/1`
    },

    {
      nome: "⚽ Artilheiro",
      descricao: "Marque 25 gols.",
      desbloqueada: totalGols >= 25,
      progresso: `${totalGols}/25`
    },
    {
      nome: "🎯 Maestro",
      descricao: "Faça 20 assistências.",
      desbloqueada: totalAssistencias >= 20,
      progresso: `${totalAssistencias}/20`
    },
    {
      nome: "🏆 Imparável",
      descricao: "Consiga 15 vitórias.",
      desbloqueada: totalVitorias >= 15,
      progresso: `${totalVitorias}/15`
    },
    {
      nome: "📅 Veterano",
      descricao: "Jogue 50 partidas.",
      desbloqueada: totalPartidas >= 50,
      progresso: `${totalPartidas}/50`
    },

    {
      nome: "⚽ Máquina de Gols",
      descricao: "Marque 100 gols.",
      desbloqueada: totalGols >= 100,
      progresso: `${totalGols}/100`
    },
    {
      nome: "🎯 Gênio da Bola",
      descricao: "Faça 75 assistências.",
      desbloqueada: totalAssistencias >= 75,
      progresso: `${totalAssistencias}/75`
    },
    {
      nome: "🏆 Dinastia",
      descricao: "Consiga 50 vitórias.",
      desbloqueada: totalVitorias >= 50,
      progresso: `${totalVitorias}/50`
    },
    {
      nome: "📅 Guerreiro",
      descricao: "Jogue 200 partidas.",
      desbloqueada: totalPartidas >= 200,
      progresso: `${totalPartidas}/200`
    },

    {
      nome: "👑 Lenda do ELITE11",
      descricao: "Marque 250 gols.",
      desbloqueada: totalGols >= 250,
      progresso: `${totalGols}/250`
    },
    {
      nome: "🔥 Rei das Assistências",
      descricao: "Faça 150 assistências.",
      desbloqueada: totalAssistencias >= 150,
      progresso: `${totalAssistencias}/150`
    },
    {
      nome: "🏆 Invencível",
      descricao: "Consiga 100 vitórias.",
      desbloqueada: totalVitorias >= 100,
      progresso: `${totalVitorias}/100`
    },
    {
      nome: "⚔️ Obsessão pelo Futebol",
      descricao: "Jogue 500 partidas.",
      desbloqueada: totalPartidas >= 500,
      progresso: `${totalPartidas}/500`
    },

    {
      nome: "🎩 Hat-Trick",
      descricao: "Marque 3 gols em uma partida.",
      desbloqueada: partidas.some((p) => p.gols >= 3),
      progresso: "-"
    },
    {
      nome: "⚽⚽⚽⚽ Pôquer",
      descricao: "Marque 4 gols em uma partida.",
      desbloqueada: partidas.some((p) => p.gols >= 4),
      progresso: "-"
    },
    {
      nome: "🎯 Maestro Supremo",
      descricao: "Faça 5 assistências em uma partida.",
      desbloqueada: partidas.some((p) => p.assistencias >= 5),
      progresso: "-"
    },
    {
      nome: "💀 Destruidor",
      descricao: "Participe de 5 gols em uma partida.",
      desbloqueada: partidas.some(
        (p) => p.gols + p.assistencias >= 5
      ),
      progresso: "-"
    },
    {
      nome: "🔥 MVP",
      descricao: "3 gols e 2 assistências em uma partida.",
      desbloqueada: partidas.some(
        (p) => p.gols >= 3 && p.assistencias >= 2
      ),
      progresso: "-"
    },

    {
      nome: "👽 Alienígena",
      descricao: "Marque 500 gols.",
      desbloqueada: totalGols >= 500,
      progresso: `${totalGols}/500`
    },
    {
      nome: "☢️ Monstro",
      descricao: "Marque 1000 gols.",
      desbloqueada: totalGols >= 1000,
      progresso: `${totalGols}/1000`
    },
    {
      nome: "🏛️ Imortal",
      descricao: "Jogue 1000 partidas.",
      desbloqueada: totalPartidas >= 1000,
      progresso: `${totalPartidas}/1000`
    },
    {
    nome: "⚡ Raio",
    descricao: "Marque 10 gols.",
    desbloqueada: totalGols >= 10,
    progresso: `${totalGols}/10`
    },
    {
    nome: "🎩 Mágico",
    descricao: "Faça 10 assistências.",
    desbloqueada: totalAssistencias >= 10,
    progresso: `${totalAssistencias}/10`
    },
    {
    nome: "🚀 Decolando",
    descricao: "Jogue 25 partidas.",
    desbloqueada: totalPartidas >= 25,
    progresso: `${totalPartidas}/25`
    },
    {
    nome: "🦁 Protagonista",
    descricao: "Participe de 200 gols.",
    desbloqueada: participacoesEmGol >= 200,
    progresso: `${participacoesEmGol}/200`
    },
    {
    nome: "☄️ Fenômeno",
    descricao: "Participe de 500 gols.",
    desbloqueada: participacoesEmGol >= 500,
    progresso: `${participacoesEmGol}/500`
    },
    {
    nome: "💀 Primeira Dor",
    descricao: "Perca sua primeira partida.",
    desbloqueada: totalDerrotas >= 1,
    progresso: `${totalDerrotas}/1`,
    negativa: true
    },
    {
    nome: "🥀 Especialista em Sofrer",
    descricao: "Acumule 10 derrotas.",
    desbloqueada: totalDerrotas >= 10,
    progresso: `${totalDerrotas}/10`,
    negativa: true
    },
    {
    nome: "🪦 Colecionador de Derrotas",
    descricao: "Acumule 50 derrotas.",
    desbloqueada: totalDerrotas >= 50,
    progresso: `${totalDerrotas}/50`,
    negativa: true
    },
    {
    nome: "🤡 Rei do Quase",
    descricao: "Acumule 100 derrotas.",
    desbloqueada: totalDerrotas >= 100,
    progresso: `${totalDerrotas}/100`,
    negativa: true
    },
    {
    nome: "😴 Sumido",
    descricao: "Termine uma partida sem gols e sem assistências.",
    desbloqueada: partidas.some(
      (p) => p.gols === 0 && p.assistencias === 0
    ),
    progresso: "-",
    negativa: true
    },
    {
    nome: "👻 Invisível",
    descricao: "Passe 10 partidas sem participar de gols.",
    desbloqueada: partidasSemParticipacao >= 10,
    progresso: `${partidasSemParticipacao}/10`,
    negativa: true
    },
    {
    nome: "🥶 Pé Gelado",
    descricao: "Passe 25 partidas sem participar de gols.",
    desbloqueada: partidasSemParticipacao >= 25,
    progresso: `${partidasSemParticipacao}/25`,
    negativa: true
    },
    {
    nome: "🤝 Rei do Empate",
    descricao: "Empate 10 partidas.",
    desbloqueada: totalEmpates >= 10,
    progresso: `${totalEmpates}/10`,
    negativa: true
    },
    {
    nome: "🛌 Funcionário do Mês",
    descricao: "Empate 25 partidas.",
    desbloqueada: totalEmpates >= 25,
    progresso: `${totalEmpates}/25`,
    negativa: true
    },
    {
    nome: "🐐 GOAT",
    descricao: "Marque 1500 gols.",
    desbloqueada: totalGols >= 1500,
    progresso: `${totalGols}/1500`
  }
  ];

  return (
    <div className="achievements-container">
      <h1>Conquistas</h1>

      {conquistas.map((c, index) => (
        <div
          key={index}
          className={`achievement ${
          c.desbloqueada ? "unlocked" : "locked"
        } ${c.negativa ? "negative" : ""}`}
        >
          <h2>{c.nome}</h2>
          <p>{c.descricao}</p>

          <p>
            <strong>Progresso:</strong> {c.progresso}
          </p>

          <span>
            {c.desbloqueada ? "Desbloqueada" : "Bloqueada"}
          </span>
        </div>
      ))}
    </div>
  );
}

export default Achievements;