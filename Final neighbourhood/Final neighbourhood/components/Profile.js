import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome5 } from '@expo/vector-icons';
import { AuthContext } from '../AuthContext';

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);

  const [deviceId, setDeviceId] = useState('Unknown');
  const [totalServices, setTotalServices] = useState(0);
  const [totalFavorites, setTotalFavorites] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      const id = await AsyncStorage.getItem('@device_id');
      setDeviceId(id || 'Unknown');

      const people = await AsyncStorage.getItem('@neighborhood_people');
      const favorites = await AsyncStorage.getItem('@neighborhood_favorites');

      setTotalServices(people ? JSON.parse(people).length : 0);
      setTotalFavorites(favorites ? JSON.parse(favorites).length : 0);
    };

    loadData();
  }, []);

  const handleLogout = async () => {
    await logout(); // important: wait for cleanup
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ alignItems: 'center' }}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{user?.name}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Role</Text>
          <Text style={styles.value}>
            {user?.username === 'provider' ? 'Service Provider' : 'Community Member'}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Device ID</Text>
          <Text style={styles.value}>{deviceId}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Total Services</Text>
          <Text style={styles.value}>{totalServices}</Text>
        </View>

        {user?.username === 'user1' && (
          <View style={styles.row}>
            <Text style={styles.label}>Favorites</Text>
            <Text style={styles.value}>{totalFavorites}</Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
        <FontAwesome5 name="sign-out-alt" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1e3c72', marginVertical: 20 },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 25,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  row: { marginBottom: 18 },
  label: { fontSize: 14, color: '#7f8c8d', fontWeight: '600' },
  value: { fontSize: 18, fontWeight: 'bold', color: '#34495e', marginTop: 2 },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e74c3c',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 30,
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginLeft: 12 },
});
