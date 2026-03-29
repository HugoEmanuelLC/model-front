import { Routes, Route } from 'react-router-dom';
import NavbarDashboard from '../../components/NavbarDashboard/NavbarDashboard';


function RoutesDashboard() {
    return (
        <>
        <NavbarDashboard />
        <Routes>
            <Route path="/dashboard" element={<h1>Tableau de bord</h1>} />
            <Route path="/dashboard/profile" element={<h1>Profil</h1>} />
            <Route path="/dashboard/settings" element={<h1>Paramètres</h1>} />
            {/* Ajoutez d'autres routes protégées ici */}
        </Routes>
        </>
    );
}   

export default RoutesDashboard;