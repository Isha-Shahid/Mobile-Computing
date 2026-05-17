import * as React from 'react';
import { useState, useCallback, useContext } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity, 
  TextInput, 
  Alert, 
  Modal,
  Button
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome5 } from '@expo/vector-icons';

export default function ShortlistScreen() {
  const { user } = useContext(AuthContext);
  const FAVORITES_KEY = user
    ? `@neighborhood_favorites_${user.id}`
    : '@neighborhood_favorites_guest';

  const [myList, setMyList] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentNote, setCurrentNote] = useState('');
  const [selectedPersonId, setSelectedPersonId] = useState(null);

  // Load favorites on focus
  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        try {
          const data = await AsyncStorage.getItem(FAVORITES_KEY);
          setMyList(data ? JSON.parse(data) : []);
        } catch (e) {
          console.error('Failed to load favorites', e);
          setMyList([]);
        }
      };
      loadData();
    }, [FAVORITES_KEY])
  );

  const handleNotePress = (person) => {
    setSelectedPersonId(person.id);
    setCurrentNote(person.userNote || '');
    setModalVisible(true);
  };

  const saveNote = async () => {
    try {
      const updatedList = myList.map(p => {
        if (p.id === selectedPersonId) {
          return { ...p, userNote: currentNote };
        }
        return p;
      });
      setMyList(updatedList);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedList));
      setModalVisible(false);
    } catch (e) {
      Alert.alert('Error', 'Could not save note.');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerRow}>
        <FontAwesome5 name="star" size={24} color="midnightblue" solid />
        <Text style={styles.header}>My Trusted Help</Text>
      </View>

      <FlatList
        data={myList}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <FontAwesome5 name="clipboard-list" size={50} color="#ccc" />
            <Text style={styles.emptyText}>No trusted help saved yet.</Text>
            <Text style={styles.emptySubText}>Shortlist neighbors to see them here.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.date}>{item.dateAdded}</Text>
            </View>
            
            <TouchableOpacity style={styles.noteBox} onPress={() => handleNotePress(item)}>
              <FontAwesome5 name="sticky-note" size={14} color="#fbc02d" />
              <Text style={styles.noteText}>
                {item.userNote ? `"${item.userNote}"` : 'Tap to add a personal note'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Modal for adding/editing note */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add/Edit Note</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Enter your note..."
              value={currentNote}
              onChangeText={setCurrentNote}
              multiline
            />
            <View style={styles.modalButtons}>
              <Button title="Save" onPress={saveNote} color="midnightblue" />
              <Button title="Cancel" onPress={() => setModalVisible(false)} color="#999" />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 20, paddingTop: 60 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  header: { fontSize: 28, fontWeight: 'bold', color: 'midnightblue', marginLeft: 12 },
  card: { 
    backgroundColor: '#fff', 
    padding: 18, 
    borderRadius: 20, 
    marginBottom: 15, 
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  date: { fontSize: 11, color: '#aaa', textTransform: 'uppercase' },
  noteBox: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    backgroundColor: '#fffde7', 
    padding: 12, 
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#fbc02d'
  },
  noteText: { marginLeft: 10, fontStyle: 'italic', color: '#5d4037', flex: 1, lineHeight: 20 },
  emptyState: { alignItems: 'center', marginTop: 100 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#999', marginTop: 15 },
  emptySubText: { fontSize: 14, color: '#bbb', marginTop: 5 },

  /* Modal styles */
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)', padding: 20 },
  modalContent: { backgroundColor: '#fff', borderRadius: 20, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: 'midnightblue' },
  modalInput: { borderWidth: 1, borderColor: '#ccc', borderRadius: 12, padding: 10, minHeight: 80, textAlignVertical: 'top', marginBottom: 20 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between' },
});
