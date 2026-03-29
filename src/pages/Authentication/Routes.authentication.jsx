import { Route } from 'react-router-dom';
import Login from './Login/Login.jsx';
import Register from './Register/Register.jsx';


function RoutesAuthentication() {
    return [
        <Route path="/login" element={<Login/>} />,
        <Route path="/register" element={<Register/>} />
    ]
}   

export default RoutesAuthentication;