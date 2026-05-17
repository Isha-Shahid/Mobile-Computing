import * as React from 'react';
import { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, 
  ScrollView, StatusBar, Keyboard 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Device from 'expo-device';

export default function AddServicesScreen({ navigation }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [desc, setDesc] = useState('');
  const [contact, setContact] = useState('');
  const [type, setType] = useState('Services');
  const [deviceId, setDeviceId] = useState('');

  useEffect(() => {
    const getDeviceId = async () => {
      let id = await AsyncStorage.getItem('@device_id');
      if (!id) {
        id = Device.osInternalBuildId || Date.now().toString();
        await AsyncStorage.setItem('@device_id', id);
      }
      setDeviceId(id);
    };
    getDeviceId();
  }, []);

  const handleAddService = async () => {
    if (!name.trim() || !category.trim() || !contact.trim() || !location.trim()) {
      Alert.alert("Missing Info", "Please provide all details to help your neighbors.");
      return;
    }

    const newNeighbor = {
      id: Date.now().toString(),
      name: name.trim(),
      category: category.trim(),
      location: location.trim(),
      desc: desc.trim(),
      contact: contact.trim(),
      type,
      status: 'Open',
      device_id: deviceId,
    };

    try {
      const existingData = await AsyncStorage.getItem('@neighborhood_people');
      const neighbors = existingData 
        ? (Array.isArray(JSON.parse(existingData)) ? JSON.parse(existingData) : []) 
        : [];
      
      const updatedNeighbors = [newNeighbor, ...neighbors];
      await AsyncStorage.setItem('@neighborhood_people', JSON.stringify(updatedNeighbors));

      Alert.alert("Success", `${name} is now part of the hub!`);

      // Clear form
      setName(''); setCategory(''); setLocation(''); setDesc(''); setContact('');
      Keyboard.dismiss();

      // Pass a flag to trigger refresh on ServicesScreen
      navigation.navigate('Home', { refresh: true });

    } catch (e) {
      Alert.alert("Error", "Could not save registration.");
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.gradientHeader}>
        <Text style={styles.headerTitle}>Register</Text>
        <Text style={styles.headerSubtitle}>Add a new service or help request</Text>
      </LinearGradient>

      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.formCard}>
          <Text style={styles.label}>Full Name / Service Title</Text>
          <View style={styles.inputWrapper}>
            <FontAwesome5 name="user" size={14} color="#2a5298" style={styles.inputIcon} />
            <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="e.g. Ali Ahmed" />
          </View>

          <Text style={styles.label}>Category</Text>
          <View style={styles.inputWrapper}>
            <FontAwesome5 name="tag" size={14} color="#2a5298" style={styles.inputIcon} />
            <TextInput style={styles.input} value={category} onChangeText={setCategory} placeholder="e.g. Plumbing, Tutor" />
          </View>

          <Text style={styles.label}>Location</Text>
          <View style={styles.inputWrapper}>
            <FontAwesome5 name="map-marker-alt" size={14} color="#2a5298" style={styles.inputIcon} />
            <TextInput style={styles.input} value={location} onChangeText={setLocation} placeholder="e.g. Block C, Sector 4" />
          </View>

          <Text style={styles.label}>Type of Listing</Text>
          <View style={styles.typeRow}>
            {['Services', 'Help Requests'].map((t) => (
              <TouchableOpacity key={t} style={[styles.typeBtn, type === t && styles.activeType]} onPress={() => setType(t)}>
                <Text style={[styles.typeText, type === t && styles.activeTypeText]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Contact Number</Text>
          <View style={styles.inputWrapper}>
            <FontAwesome5 name="phone" size={14} color="#2a5298" style={styles.inputIcon} />
            <TextInput style={styles.input} value={contact} onChangeText={setContact} keyboardType="phone-pad" placeholder="0300-XXXXXXX" />
          </View>

          <Text style={styles.label}>Detailed Description</Text>
          <TextInput style={[styles.input, styles.textArea]} value={desc} onChangeText={setDesc} multiline placeholder="Tell us more about what you offer or need..." />

          <TouchableOpacity style={styles.submitBtn} onPress={handleAddService}>
            <LinearGradient colors={['#4facfe', '#00f2fe']} start={{x:0, y:0}} end={{x:1, y:0}} style={styles.gradientBtn}>
              <Text style={styles.submitBtnText}>Confirm Registration</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8', marginTop: -30 },
  gradientHeader: { paddingHorizontal: 25, paddingTop: 60, paddingBottom: 50 },
  headerTitle: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 5 },
  formCard: { backgroundColor: '#fff', marginHorizontal: 20, borderRadius: 25, padding: 25, elevation: 10 },
  label: { fontSize: 12, fontWeight: '700', color: '#1e3c72', marginBottom: 8, marginTop: 20, textTransform: 'uppercase' },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: '#f0f0f0' },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 10, fontSize: 16, color: '#333' },
  textArea: { height: 100, textAlignVertical: 'top', backgroundColor: '#f9f9f9', borderRadius: 15, padding: 15, marginTop: 10 },
  typeRow: { flexDirection: 'row', marginTop: 10 },
  typeBtn: { paddingVertical: 10, paddingHorizontal: 15, borderRadius: 12, backgroundColor: '#f1f3f5', marginRight: 10 },
  activeType: { backgroundColor: '#1e3c72' },
  typeText: { color: '#7f8c8d', fontSize: 13, fontWeight: '600' },
  activeTypeText: { color: '#fff' },
  submitBtn: { marginTop: 40, borderRadius: 15, overflow: 'hidden' },
  gradientBtn: { padding: 18, alignItems: 'center' },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
