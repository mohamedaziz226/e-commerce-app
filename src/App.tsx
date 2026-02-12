import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Sign from './pages/Sign';
import Nopath from './pages/Nopath';
import Admin from './components/Admin';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import CustomerServices from './pages/CustomerServices';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import Weeks_discount from './components/Weeks_discount'; 
// Protected Route - Nécessite authentification
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

// Admin Route - Nécessite rôle admin
const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
};

// Route publique - Redirige si déjà connecté
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isAdmin } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? "/admin" : "/home"} replace />;
  }

  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Page Sign comme page d'accueil */}
      <Route 
        path="/" 
        element={
          <PublicRoute>
            <Sign />
          </PublicRoute>
        } 
      />

      {/* Routes protégées avec Layout */}
      <Route 
        path="/home" 
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Home />} />
       
      </Route>
      {/* ✅ Route Wishlist protégée */}
      <Route 
        path="/wishlist" 
        element={
          <ProtectedRoute>
            <Wishlist />
          </ProtectedRoute>
        } 
      />

      {/* Route Admin protégée */}
      <Route 
        path="/admin" 
        element={
          <AdminRoute>
            <Admin />
          </AdminRoute>
        } 
      />
      

      {/* Redirection de /sign vers / */}
      <Route path="/sign" element={<Navigate to="/" replace />} />
      

      {/* Route 404 */}
      <Route path="*" element={<Nopath />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/orders" element={<Orders />} /> 
      <Route path="/Weeks_discount" element={<Weeks_discount />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;