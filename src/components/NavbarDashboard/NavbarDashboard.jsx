import { NavLink } from "react-router-dom";


function NavbarDashboard() {
    return (
        <nav>
            <NavLink to="/dashboard">Dashboard</NavLink> |&nbsp;
            <NavLink to="/profile">Profil</NavLink> |&nbsp;
            <NavLink to="/settings">Paramètres</NavLink> |&nbsp;
            <NavLink to="/logout">Déconnexion</NavLink>
        </nav>
    );
}

export default NavbarDashboard;