import { Link } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import "./Header.css";

function Header() {
  return (
    <header>
      <Link to="/">
        <h2>News Explorer</h2>
      </Link>

      <Navigation />
    </header>
  );
}

export default Header;
