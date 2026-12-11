import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import api from '../api';

export default function SavedScreen({ navigation }) {
  const [saved, setSaved] = useState([]);

  const loadSaved = async () => {
    try {
      const res = await api.get('/chat/saved');
      setSaved(res.data);
    } catch (e) { console.log(e); }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadSaved);
    return unsubscribe;
  }, [navigation]);

  const remove = async (id) => {
    try {
      await api.delete(`/chat/saved/${id}`);
      loadSaved();
    } catch (e) { Alert.alert('Error', 'Could not remove'); }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={saved}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              <Text style={styles.label}>⭐ {item.label}</Text>
              <TouchableOpacity onPress={() => remove(item.id)}>
                <Text style={{ color: '#ef4444', fontWeight: 'bold' }}>Remove</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.content}>{item.content}</Text>
            <Text style={{ fontSize: 11, color: '#94a3b8', marginTop: 10 }}>{new Date(item.created_at).toLocaleString()}</Text>
          </View>
        )}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Text style={{ fontSize: 40, marginBottom: 10 }}>⭐</Text>
            <Text style={{ color: '#64748b' }}>No saved outputs yet.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3e8ff' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#f59e0b', shadowColor: '#000', shadowOpacity: 0.05, elevation: 2 },
  label: { fontWeight: 'bold', color: '#1e1b4b', fontSize: 15 },
  content: { color: '#334155', fontSize: 14, lineHeight: 22 }
});