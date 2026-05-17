import React, { createContext, useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

const DEMO_USERS = [
  {
    id: '1',
    name: 'Community Member',
    username: 'user1',
    password: '1234',
    role: 'member', // can browse & shortlist
  },
  {
    id: '2',
    name: 'Service Provider',
    username: 'provider',
    password: '1234',
    role: 'provider', // can add services
  },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const savedUser = await AsyncStorage.getItem('@current_user');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (e) {
        console.error('Failed to load user', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadUser();
  }, []);

  const login = async (username, password) => {
    const found = DEMO_USERS.find(
      u =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password
    );

    if (!found) return false;

    setUser(found);
    await AsyncStorage.setItem('@current_user', JSON.stringify(found));
    return true;
  };

  const logout = async () => {
    try {
      setUser(null);
      await AsyncStorage.removeItem('@current_user');
      await AsyncStorage.removeItem('@neighborhood_favorites');
    } catch (e) {
      console.error('Logout failed', e);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="midnightblue" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
