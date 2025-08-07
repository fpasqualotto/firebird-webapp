import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import SupportPage from './pages/SupportPage';
import ProfilePage from './pages/ProfilePage';
import EditorialPage from './pages/EditorialPage';
import AboutPage from './pages/AboutPage';
import Navbar from './components/Navbar';

// Componente para rotas protegidas
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

// ...existing code...
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Rota de login pública */}
          <Route path="/login" element={<LoginPage />} />

          {/* Rotas principais protegidas */}
          <Route
            path="*"
            element={
              <>
                <Navbar />
                <div className="main-content">
                  {/* Rotas protegidas diretamente aqui */}
                  <Routes>
                    <Route path="/" element={
                      <ProtectedRoute>
                        <HomePage />
                      </ProtectedRoute>
                    } />
                    <Route path="/home" element={
                      <ProtectedRoute>
                        <HomePage />
                      </ProtectedRoute>
                    } />
                    <Route path="/suporte" element={
                      <ProtectedRoute>
                        <SupportPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/profile" element={
                      <ProtectedRoute>
                        <ProfilePage />
                      </ProtectedRoute>
                    } />
                    <Route path="/editorial" element={
                      <ProtectedRoute>
                        <EditorialPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/about" element={
                      <ProtectedRoute>
                        <AboutPage />
                      </ProtectedRoute>
                    } />
                    {/* Página não encontrada */}
                    <Route path="*" element={
                      <ProtectedRoute>
                        <div>Página não encontrada</div>
                      </ProtectedRoute>
                    } />
                  </Routes>
                </div>
              </>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}


export default App;