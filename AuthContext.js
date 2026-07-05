import { createContext, useContext, useState } from 'react';
import { isLoggedIn, logout as authLogout } from './auth';

const AuthCtx = createContext();
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn);

  const login = () => setLoggedIn(true);

  const logout = () => {
    authLogout();
    setLoggedIn(false);
  };

  return (
    <AuthCtx.Provider value={{ loggedIn, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}