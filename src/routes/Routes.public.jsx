import { Routes, Route } from 'react-router-dom';
import RoutesAuthentication from '../pages/Authentication/Routes.authentication';
import RoutesWebsite from '../pages/Website/Routes.website';
import NavbarPublic from '../components/NavbarPublic/NavbarPublic.jsx';


function RoutesPublic() {
    return (
        <>
        <NavbarPublic />
        <Routes>
            {RoutesWebsite()}
            {RoutesAuthentication()}

            <Route path="*" element={<h1>404 - Public</h1>} />
        </Routes>
        </>
    );
}

export default RoutesPublic;