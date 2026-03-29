import { useAuth } from '../contexts/AuthContext.jsx';
import RoutesDashboard from '../pages/Dashboard/Routes.dashboard.jsx';
import RoutesPublic from './Routes.public.jsx';


function RoutesController(){
    const { status } = useAuth();

    return (
        <>
        { status === "loading" && <h1>LOADING...</h1> }
        { status === "unauthenticated" && <RoutesPublic></RoutesPublic> }
        { status === "authenticated" && <RoutesDashboard></RoutesDashboard> }
        </>    
    )
}
export default RoutesController; 