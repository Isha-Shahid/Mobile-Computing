import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';

export default function ServicesScreen({ navigation }) {
  const services = [
    { id: '1', name: 'Plumber', contact: 'Call: +92 300 1234567' },
    { id: '2', name: 'Electrician', contact: 'Call: +92 321 9876543' },
    { id: '3', name: 'Gardener', contact: 'Call: +92 345 2223344' },
    { id: '4', name: 'Tutor', contact: 'Email: tutorhelp@example.com' },
  ];

  const handlePress = (item) => {
    if (Platform.OS === 'web') {
      // Use browser alert for web
      alert(`${item.name}\n${item.contact}`);
    } else {
      // Native alert for mobile
      Alert.alert(item.name, item.contact);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Neighbourhood Services</Text>

      <FlatList
        data={services}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => handlePress(item)}
            activeOpacity={0.7}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardText}>{item.contact}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 80 }} // avoid button overlap
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddService')}
        activeOpacity={0.7}>
        <Text style={styles.addButtonText}>+ Add New Service</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fefefe', padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', color: 'midnightblue', textAlign: 'center', marginBottom: 10 },
  card: { backgroundColor: '#f5f5f5', padding: 15, borderRadius: 10, marginVertical: 6 },
  cardTitle: { fontWeight: 'bold', fontSize: 18, color: '#222' },
  cardText: { fontSize: 14, color: '#555' },
  addButton: { backgroundColor: 'midnightblue', padding: 12, borderRadius: 25, marginTop: 20, alignItems: 'center', position: 'absolute', bottom: 20, left: 20, right: 20 },
  addButtonText: { color: 'white', fontWeight: 'bold' },
});
