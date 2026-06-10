import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShopingBasket, faTags } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  return (
    <header className="header">
      <div className="container"></div>
      <a href="/" className="link"></a>
      <nav className="nav"></nav>
      <ul>
        <li>
          <a href="/" className="nav-link">
            {" "}
            Home
          </a>
        </li>
        <li>
          <a href="/about" className="nav-link">
            About
          </a>
        </li>
        <li>
          <a href="/contact" className="nav-link">
            contact
          </a>
        </li>

        <li>
          <a href="/login" className="nav-link">
            Login
          </a>
        </li>

        <li>
          <a href="/cart" className="nav-link">
            contact
          </a>
        </li>
      </ul>
    </header>
  );
};
