import "./dashboard.css";

function Dashboard() {
  const partidas = JSON.parse(localStorage.getItem("partidas")) || [];

  const totalPartidas = partidas.length;

  const totalGols = partidas.reduce((t, p) => t + p.gols, 0);

  const totalAssistencias = partidas.reduce(
    (t, p) => t + p.assistencias,
    0
  );

  const totalVitorias = partidas.filter(
    (p) => p.resultado === "Vitória"
  ).length;

  const taxaVitorias =
    totalPartidas > 0
      ? Math.round((totalVitorias / totalPartidas) * 100)
      : 0;

  const stats = [
    {
      icon: "⚽",
      label: "Gols",
      value: totalGols,
      tone: "neon"
    },
    {
      icon: "🎯",
      label: "Assistências",
      value: totalAssistencias,
      tone: "purple"
    },
    {
      icon: "🏆",
      label: "Vitórias",
      value: totalVitorias,
      tone: "neon"
    },
    {
      icon: "📅",
      label: "Partidas",
      value: totalPartidas,
      tone: "muted"
    },
    {
      icon: "🔥",
      label: "Taxa de Vitória",
      value: `${taxaVitorias}%`,
      tone: "highlight"
    }
  ];

  return (
    <div className="dashboard">
      <div className="header">
        <h1>ESTATÍSTICAS</h1>
        <p>Monitoramento do seu desempenho</p>
      </div>

      <div className="cards">
        {stats.map((s, i) => (
          <div key={i} className={`card ${s.tone}`}>
            <span className="icon">{s.icon}</span>
            <h2>{s.label}</h2>
            <p>{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;