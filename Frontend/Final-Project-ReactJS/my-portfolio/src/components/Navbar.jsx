import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center p-5 shadow">
      <h2 className="text-2xl font-bold">Agency</h2>

      <div className="flex gap-5">
        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        <Link to="/projects">Projects</Link>

        <Link to="/services">Services</Link>

        <Link to="/contact">Contact</Link>
      </div>

      <button>Theme</button>
    </nav>
  );
}

export default Navbar;
