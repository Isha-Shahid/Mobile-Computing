import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FontAwesome5 name="hands-helping" size={90} color="white" />
      <Text style={styles.title}>Neighbourhood Services</Text>
      <Text style={styles.subtitle}>Helping hands, close to home</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Services')}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'midnightblue', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white', marginTop: 20 },
  subtitle: { color: 'white', fontSize: 16, marginBottom: 40 },
  button: { backgroundColor: 'white', padding: 12, borderRadius: 25 },
  buttonText: { color: 'midnightblue', fontWeight: 'bold' },
});
