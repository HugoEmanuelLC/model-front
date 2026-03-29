import { NavLink } from "react-router-dom";


function NavbarPublic() {
    return (
        <nav>
            <NavLink to="/">Accueil</NavLink> |&nbsp;
            <NavLink to="/about">À propos</NavLink> |&nbsp;
            <NavLink to="/contact">Contact</NavLink> |&nbsp;
            <NavLink to="/login">Connexion</NavLink> |&nbsp;
            <NavLink to="/register">Inscription</NavLink> |&nbsp;
            <NavLink to="/dashboard">Error</NavLink>
        </nav>
    );
}

export default NavbarPublic;