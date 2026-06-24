import { createContext, useState, useEffect, useContext } from 'react';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,  setUser]  = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  // Task 3: Rehydrate user from stored token on app load
  useEffect(() => {
    if (!token) return;
    try {
      const decoded = jwtDecode(token);
      // Check token hasn't expired
      if (decoded.exp * 1000 > Date.now()) {
        setUser(decoded);
      } else {
        logout();
      }
    } catch {
      logout();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const _storeToken = (tkn) => {
    localStorage.setItem('token', tkn);
    setToken(tkn);
    setUser(jwtDecode(tkn));
  };

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password });
    _storeToken(res.data.token);
    return res.data;
  };

  const register = async (email, password) => {
    const res = await axios.post('/api/auth/register', { email, password });
    _storeToken(res.data.token);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
