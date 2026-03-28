import { useState, useCallback, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  password: string; // hashed later if needed
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true); // ⭐ FIX FLICKER

  // ✅ Restore session (NO FLICKER)
  useEffect(() => {
    const storedAuth = localStorage.getItem('auth');

    if (storedAuth) {
      try {
        const data = JSON.parse(storedAuth);

        if (Date.now() < data.expiry) {
          setUser(data.user);
        } else {
          localStorage.removeItem('auth');
        }
      } catch (err) {
        console.error("Failed to parse auth:", err);
        localStorage.removeItem('auth');
      }
    }

    setIsInitializing(false); // ⭐ IMPORTANT
  }, []);

  // ✅ SIGNUP
  const signup = useCallback(async (name: string, email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    await new Promise((r) => setTimeout(r, 800)); // simulate API delay

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const exists = users.find((u: User) => u.email === email);
    if (exists) {
      setError('User already exists');
      setIsLoading(false);
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password, // you can hash this before storing if needed
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    setIsLoading(false);
    return newUser;
  }, []);

  // ✅ LOGIN
  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    await new Promise((r) => setTimeout(r, 800));

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find(
      (u: User) => u.email === email && u.password === password
    );

    if (!user) {
      setError('Invalid credentials');
      setIsLoading(false);
      throw new Error('Invalid credentials');
    }

    setIsLoading(false);
    return user;
  }, []);

  // ✅ SET AUTH USER
  const setAuthUser = (user: User) => {
    setUser(user);

    localStorage.setItem(
      'auth',
      JSON.stringify({
        user,
        expiry: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
      })
    );
  };

  // ✅ LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth');
  };

  return {
    user,
    isLoading,
    error,
    login,
    signup,
    logout,
    setAuthUser,
    isAuthenticated: !!user,
    isInitializing, // ⭐ IMPORTANT
  };
}