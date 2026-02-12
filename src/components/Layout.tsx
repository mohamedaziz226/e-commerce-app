import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from './Header';
import SideBar from './children/SideBar.tsx';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <style>{`
        .layout-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #f5f5f5;
        }

        .main-content {
          flex: 1;
          padding-top: 130px; /* Espace pour le header fixe */
        }

        @media (max-width: 768px) {
          .main-content {
            padding-top: 110px;
          }
        }
      `}</style>

      <div className='layout-container'>
        {/* Header */}
        <Header user={user} onLogout={handleLogout} />
        
        {/* Sidebar */}
        <SideBar user={user} onLogout={handleLogout} />
        
        {/* Main Content */}
        <main className='main-content'>
          <Outlet />
        </main>
        
        {/* Footer (optionnel) */}
        {/* <Footer /> */}
      </div>
    </>
  );
};

export default Layout;