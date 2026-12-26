import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <nav>
        <div>
          <p>KENT</p>
        </div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/work">Work</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/art">Art</Link>
        <Link to="/hire-me">Hire Me!</Link>
      </nav>
    </header>
  );
}

export default Header;