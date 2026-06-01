import { useNavigate } from "react-router-dom";
import "./home.css";

function Home() {
  const navigate = useNavigate();

  function iniciarCarreira() {
    const existe = localStorage.getItem("partidas");

    if (!existe) {
      localStorage.setItem("partidas", JSON.stringify([]));
    }

    navigate("/partidas");
  }

  return (
    <section className="hero">
      <div className="hero-text">
        <h1>ELITE11</h1>

        <p>
          Transforme suas partidas em estatísticas reais,
          acompanhe sua evolução e construa sua carreira de jogador.
        </p>

        <div className="hero-buttons">
          <button onClick={iniciarCarreira}>
            Começar carreira
          </button>

          <button
            className="secondary"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>
        </div>
      </div>

      <div className="hero-image">
        <img src="/pngwing.com.png" alt="Jogador" />
      </div>
    </section>
  );
}

export default Home;