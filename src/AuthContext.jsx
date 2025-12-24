// src/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLogin, useLogout } from './services/authService';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const loginMutation = useLogin();
  const logoutMutation = useLogout();

  // Check for existing session on app load
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    // const userData = localStorage.getItem('userData');

    if (token ) {
    //   setUser(JSON.parse(userData));
      setIsAuthenticated(true);
      // You might want to validate the token with the server here
    }
  }, []);

  const login = async (credentials) => {
    try {
      const result = await loginMutation.mutateAsync(credentials);

      // Assuming the API returns user data and token
      if (result.token) {
        localStorage.setItem('authToken', result.token);
        // localStorage.setItem('userData', JSON.stringify(result.user));
        // setUser(result.user);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        return { success: false, error: 'Invalid response from server' };
      }
    } catch (error) {
      return { success: false, error: error.message || 'Login failed' };
    }
  };

  const logout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always clear local state regardless of API call success
      localStorage.removeItem('authToken');
    //   localStorage.removeItem('userData');
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    isLoading: loginMutation.isLoading || logoutMutation.isLoading,
    loginError: loginMutation.error,
    logoutError: logoutMutation.error,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};