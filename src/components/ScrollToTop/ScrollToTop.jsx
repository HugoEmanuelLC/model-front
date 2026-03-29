// src/components/ScrollToTop.jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]); // Exécute le défilement à chaque changement de pathname

    return null; // Ce composant ne rend rien visuellement
}

export default ScrollToTop;