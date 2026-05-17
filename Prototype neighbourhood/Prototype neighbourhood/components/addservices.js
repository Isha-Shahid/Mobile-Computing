import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';

export default function AddServiceScreen({ navigation }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = () => {
    if (!name || !contact || !desc) {
      if (Platform.OS === 'web') {
        alert('Error: Please fill all fields');
      } else {
        Alert.alert('Error', 'Please fill all fields');
      }
      return;
    }

    if (Platform.OS === 'web') {
      alert('Success: Service added successfully');
    } else {
      Alert.alert('Success', 'Service added successfully');
    }

    // Clear form
    setName('');
    setContact('');
    setDesc('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add a New Service</Text>

      <TextInput
        placeholder="Service Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Contact Info"
        value={contact}
        onChangeText={setContact}
        style={styles.input}
      />

      <TextInput
        placeholder="Description"
        value={desc}
        onChangeText={setDesc}
        style={[styles.input, { height: 100 }]}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit} activeOpacity={0.7}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Services')} activeOpacity={0.7}>
        <Text style={styles.link}>Back to Services</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff8e1', padding: 20, justifyContent: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', color: 'midnightblue', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
  button: { backgroundColor: 'midnightblue', padding: 12, borderRadius: 25, alignItems: 'center', marginTop: 10 },
  buttonText: { color: 'white', fontWeight: 'bold' },
  link: { color: 'midnightblue', textAlign: 'center', marginTop: 15 },
});
