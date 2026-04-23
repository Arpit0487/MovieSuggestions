import { Link } from "react-router-dom";
import "../css/navbar.css"

function navBar() {
    return (
        <nav className="navBar">
            <div className="navbar-brand">
                <Link to="/">Movie App</Link>
            </div>
            <div className="navbarLinks">
                <Link to="/" className="navLink">Home</Link>
                <Link to="/Favorites" className="navLink">Favorites</Link>
            </div>
        </nav>
    )
};

export default navBar;