import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { toggleShortlist, isShortlisted } from './StorageHelper';

export default function DetailsScreen({ route }) {
  const { person } = route.params;
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const checkStatus = async () => {
      const exists = await isShortlisted(person.id);
      setIsFav(exists);
    };
    checkStatus();
  }, []);

  const handleToggleShortlist = async () => {
    const added = await toggleShortlist(person);
    setIsFav(added);
    Alert.alert(
      added ? 'Added to Trusted Help' : 'Removed',
      added
        ? `${person.name} added to trusted help.`
        : `${person.name} removed from trusted help.`
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{person.name.charAt(0)}</Text>
        </View>

        <Text style={styles.name}>{person.name}</Text>
        <Text style={styles.category}>{person.category}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Contact Info</Text>
          <Text style={styles.infoText}>
            📞 {person.contact || 'No phone available'}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Description</Text>
          <Text style={styles.infoText}>
            {person.desc || 'No description provided.'}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, isFav && styles.buttonAdded]}
          onPress={handleToggleShortlist}
        >
          <FontAwesome5 name="star" size={16} solid={isFav} color="white" />
          <Text style={styles.buttonText}>
            {isFav ? 'Trusted' : 'Add to Trusted'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 25, padding: 25, alignItems: 'center' },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'midnightblue', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: 'white', fontSize: 36, fontWeight: 'bold' },
  name: { fontSize: 26, fontWeight: 'bold', marginTop: 10 },
  category: { fontSize: 18, color: 'midnightblue', marginBottom: 20 },
  infoBox: { width: '100%', backgroundColor: '#f8f9fa', padding: 15, borderRadius: 15, marginBottom: 15 },
  infoTitle: { fontWeight: 'bold', fontSize: 14, marginBottom: 5 },
  infoText: { fontSize: 15 },
  button: { flexDirection: 'row', backgroundColor: '#fbc02d', padding: 12, borderRadius: 20 },
  buttonAdded: { backgroundColor: '#9e9e9e' },
  buttonText: { color: 'white', marginLeft: 10, fontWeight: 'bold' },
});
