import React, { useState, useEffect } from 'react';
import type { User } from '../types';
import type { ReactNode } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (provider: 'google' | 'email'): Promise<void> => {
    setIsLoading(true);

    // Simulate login process
    await new Promise(resolve => setTimeout(resolve, 1000));

    const mockUser: User = {
      id: '1',
      email: provider === 'google' ? 'user@gmail.com' : 'user@example.com',
      name: 'John Doe',
      avatar: 'https://lh3.googleusercontent.com/a/default-user=s96-c',
      preferences: {
        theme: 'auto',
        searchDepth: 'detailed',
        defaultTimeRange: 'all',
        autoSave: true,
        emailNotifications: false
      }
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const logout = async (): Promise<void> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    setUser(null);
    localStorage.removeItem('user');
    setIsLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};