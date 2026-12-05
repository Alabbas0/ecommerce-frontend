import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Mock accounts as required by the task
  const mockAccounts = {
    'customer@test.com': { id: 1, name: 'Test Customer', role: 'customer', email: 'customer@test.com' },
    'admin@test.com': { id: 2, name: 'System Admin', role: 'admin', email: 'admin@test.com' }
  };

  const login = async (email, password) => {
    // Simulate API delay
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (mockAccounts[email] && password === 'password123') {
          setUser(mockAccounts[email]);
          resolve(mockAccounts[email]);
        } else {
          reject(new Error('Invalid email or password. Try customer@test.com or admin@test.com with password123'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);