import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import initialData from './servicesData.json';
import { AuthContext } from '../AuthContext';

const PEOPLE_KEY = '@neighborhood_people';

export default function ServicesScreen({ navigation }) {
  const { user } = useContext(AuthContext);

  const FAVORITES_KEY = user
    ? `@neighborhood_favorites_${user.id}`
    : '@neighborhood_favorites_guest';

  const [people, setPeople] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedPeople = await AsyncStorage.getItem(PEOPLE_KEY);
        const savedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);

        if (savedPeople) {
          setPeople(JSON.parse(savedPeople));
        } else {
          setPeople(initialData);
          await AsyncStorage.setItem(PEOPLE_KEY, JSON.stringify(initialData));
        }

        setFavorites(savedFavorites ? JSON.parse(savedFavorites) : []);
      } catch (e) {
        console.error(e);
        setPeople(initialData);
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    };

    const unsubscribe = navigation.addListener('focus', loadData);
    return unsubscribe;
  }, [navigation, FAVORITES_KEY]);

  const toggleFavorite = async (person) => {
    try {
      let updatedFavorites;
      const exists = favorites.some(f => f.id === person.id);

      if (exists) {
        updatedFavorites = favorites.filter(f => f.id !== person.id);
      } else {
        updatedFavorites = [
          ...favorites,
          { ...person, dateAdded: new Date().toLocaleDateString() },
        ];
      }

      setFavorites(updatedFavorites);
      await AsyncStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(updatedFavorites)
      );
    } catch (e) {
      Alert.alert('Error', 'Could not update favorites.');
    }
  };

  const filteredPeople = people.filter(item =>
    item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="midnightblue" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <FontAwesome5 name="search" size={16} color="#999" />
          <TextInput
            placeholder="Find a neighbor or service..."
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredPeople}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => {
          const isFavorite = favorites.some(f => f.id === item.id);

          return (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() =>
                navigation.navigate('Details', { person: item })
              }
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {item.name?.charAt(0).toUpperCase()}
                </Text>
              </View>

              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.category}>{item.category}</Text>
              </View>

              <TouchableOpacity
                onPress={() => toggleFavorite(item)}
                onPressIn={(e) => e.stopPropagation()}
              >
                <FontAwesome5
                  name="star"
                  size={20}
                  solid={isFavorite}
                  color={isFavorite ? '#fbc02d' : '#ccc'}
                />
              </TouchableOpacity>

              <FontAwesome5
                name="chevron-right"
                size={12}
                color="#ddd"
                style={{ marginLeft: 10 }}
              />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f3f5',
    paddingHorizontal: 15,
    borderRadius: 25,
    height: 50,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 15,
    marginTop: 12,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 3,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: 'midnightblue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  info: { flex: 1, marginLeft: 15 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  category: {
    color: 'midnightblue',
    fontSize: 14,
    fontWeight: '600',
  },
});
