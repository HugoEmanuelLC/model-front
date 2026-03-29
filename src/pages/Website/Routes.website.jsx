import { Route } from 'react-router-dom';


function RoutesWebsite() {
    return [
        <Route path="/" element={<h1>Accueil</h1>} />,
        <Route path="/about" element={<h1>À propos</h1>} />,
        <Route path="/contact" element={<h1>Contact</h1>} />
    ]
}

export default RoutesWebsite;