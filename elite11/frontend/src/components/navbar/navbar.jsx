import "./navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>ELITE11</h2>

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        <li>
          <Link to="/profile">Perfil</Link>
        </li>

        <li>
          <Link to="/partidas">Partidas</Link>
        </li>

        <li>
          <Link to="/achievements">Conquistas</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;