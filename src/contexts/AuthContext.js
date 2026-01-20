// src/contexts/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

// Create the context
export const AuthContext = createContext(null);

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing token on load
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        // Check if token is expired
        if (decoded.exp * 1000 < Date.now()) {
          localStorage.removeItem('token');
        } else {
          setUser({ ...decoded, token });
        }
      } catch (error) {
        console.error('Invalid token:', error);
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  // Login function with valid 3-part mock JWT
  const login = async (email, password) => {
    // Choose one of these mock tokens by uncommenting the desired role

    // ADMIN ROLE
    const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYWRtaW4iLCJuYW1lIjoiUGxhdGZvcm0gQWRtaW4iLCJpYXQiOjE3MjU3MDAwMDAsImV4cCI6MjcyNTcwMDAwMH0.mock-admin-signature";

    // PROJECT CREATOR ROLE
    //const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoicHJvamVjdC1jcmVhdG9yIiwibmFtZSI6IkNyZWF0b3IgVXNlciIsImlhdCI6MTcyNTcwMDAwMCwiZXhwIjoyNzI1NzAwMDAwfQ.mock-creator-signature";

    // INVESTOR ROLE
    //const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiaW52ZXN0b3IiLCJuYW1lIjoiSW52ZXN0b3IgVXNlciIsImlhdCI6MTcyNTcwMDAwMCwiZXhwIjoyNzI1NzAwMDAwfQ.mock-investor-signature";

    localStorage.setItem('token', mockToken);

    try {
      const decoded = jwtDecode(mockToken);
      setUser({ ...decoded, token: mockToken });
    } catch (error) {
      console.error('Failed to decode token:', error);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, setUser }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// Default export for use in index.js
export default AuthProvider;