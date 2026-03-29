import ScrollToTop from './components/ScrollToTop/ScrollToTop.jsx';
import RoutesController from './routes/routes.controller.jsx';

import { AuthProvider } from './contexts/AuthContext.jsx';

function App() {
  return (
    <AuthProvider>
        <ScrollToTop /> 
        <RoutesController />
    </AuthProvider>
  );
}

export default App;