import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'User';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log('🔄 AuthProvider mounted, checking localStorage...');
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem('ridex_user');
        console.log('📦 Stored user from localStorage:', storedUser);
        
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          console.log('✅ User loaded:', parsedUser);
          setUser(parsedUser);
        } else {
          console.log('⚠️ No user in localStorage');
        }
      } catch (error) {
        console.error('❌ Error loading user:', error);
        localStorage.removeItem('ridex_user');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    console.log('🔐 Login attempt for:', email);
    
    try {
      // Appel à votre backend
      const response = await axios.post('http://localhost:8000/login', {
        email,
        password
      });

      console.log('📡 Backend response:', response.data);

      // Vérifiez la structure de la réponse de votre backend
      if (response.data && response.data.success) {
        const userData: User = {
          id: response.data.user.id,
          name: response.data.user.name,
          email: response.data.user.email,
          role: response.data.user.role, // Assurez-vous que votre backend renvoie 'Admin' ou 'User'
          avatar: response.data.user.avatar
        };

        console.log('💾 Saving user to state and localStorage:', userData);
        
        setUser(userData);
        localStorage.setItem('ridex_user', JSON.stringify(userData));
        
        console.log('✅ Login successful');
        return true;
      }

      console.log('❌ Invalid credentials or backend error');
      return false;
      
    } catch (error) {
      console.error('💥 Login error:', error);
      
      // FALLBACK : Utilisateur mock pour le développement
      console.log('⚠️ Using mock user for development');
      
      const MOCK_USERS = [
        {
          id: 1,
          name: 'Admin User',
          email: 'admin@ridex.com',
          password: 'admin123',
          role: 'Admin' as const,
        },
        {
          id: 2,
          name: 'John Doe',
          email: 'user@ridex.com',
          password: 'user123',
          role: 'User' as const,
        }
      ];

      const foundUser = MOCK_USERS.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (foundUser) {
        const userData: User = {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
          role: foundUser.role,
        };

        console.log('💾 Using mock user:', userData);
        setUser(userData);
        localStorage.setItem('ridex_user', JSON.stringify(userData));
        return true;
      }

      return false;
    }
  };

  const logout = () => {
    console.log('👋 Logging out...');
    setUser(null);
    localStorage.removeItem('ridex_user');
  };

  const isAdmin = user?.role === 'Admin';
  const isAuthenticated = user !== null;

  console.log('🎯 Current auth state:', { user, isAdmin, isAuthenticated, isLoading });

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAdmin,
    isAuthenticated,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

export { AuthContext };