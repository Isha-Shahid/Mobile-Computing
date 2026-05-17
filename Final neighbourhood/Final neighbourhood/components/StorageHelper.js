import AsyncStorage from '@react-native-async-storage/async-storage';

const PEOPLE_KEY = '@neighborhood_people';
const SHORTLIST_KEY = '@neighborhood_favorites';

export const loadPeople = async () => {
  try {
    const val = await AsyncStorage.getItem(PEOPLE_KEY);
    return val ? JSON.parse(val) : [];
  } catch {
    return [];
  }
};

// Save all people
export const savePeople = async (list) => {
  try {
    await AsyncStorage.setItem(PEOPLE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error(e);
  }
};

/* ================= SHORTLIST / FAVORITES ================= */

// Get shortlist
export const getShortlist = async () => {
  try {
    const val = await AsyncStorage.getItem(SHORTLIST_KEY);
    return val ? JSON.parse(val) : [];
  } catch {
    return [];
  }
};

// Check if already shortlisted
export const isShortlisted = async (id) => {
  const list = await getShortlist();
  return list.some(p => p.id === id);
};

// Toggle shortlist (ADD / REMOVE)
export const toggleShortlist = async (person) => {
  try {
    const current = await getShortlist();
    const exists = current.find(p => p.id === person.id);

    let updated;

    if (exists) {
      // REMOVE (undo favourite)
      updated = current.filter(p => p.id !== person.id);
    } else {
      // ADD (favourite)
      updated = [
        ...current,
        {
          ...person,
          dateAdded: new Date().toLocaleDateString(),
        },
      ];
    }

    await AsyncStorage.setItem(SHORTLIST_KEY, JSON.stringify(updated));
    return !exists; // true = added, false = removed
  } catch {
    return false;
  }
};
