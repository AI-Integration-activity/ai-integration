import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { setToken } from '../api';

export default function DashboardScreen({ navigation, setAuth }) {
  const logout = async () => {
    await setToken(null);
    setAuth(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>🏠 Dashboard</Text>
            <Text style={styles.headerSub}>Welcome back!</Text>
          </View>
          <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={[styles.card, { borderTopColor: '#8b5cf6' }]} onPress={() => navigation.navigate('Chat')}>
          <Text style={styles.cardEmoji}>💬</Text>
          <View>
            <Text style={styles.cardTitle}>AI Chat</Text>
            <Text style={styles.cardDesc}>Chat with AI and save history</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, { borderTopColor: '#3b82f6' }]} onPress={() => navigation.navigate('History')}>
          <Text style={styles.cardEmoji}>📜</Text>
          <View>
            <Text style={styles.cardTitle}>Chat History</Text>
            <Text style={styles.cardDesc}>View all your past conversations</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, { borderTopColor: '#f59e0b' }]} onPress={() => navigation.navigate('Saved')}>
          <Text style={styles.cardEmoji}>⭐</Text>
          <View>
            <Text style={styles.cardTitle}>Saved Outputs</Text>
            <Text style={styles.cardDesc}>Your bookmarked AI replies</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, { borderTopColor: '#10b981' }]} onPress={() => navigation.navigate('About')}>
          <Text style={styles.cardEmoji}>ℹ️</Text>
          <View>
            <Text style={styles.cardTitle}>About</Text>
            <Text style={styles.cardDesc}>Version v1.4.0 (Mobile)</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3e8ff' },
  scroll: { padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, marginTop: 10 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#1e1b4b' },
  headerSub: { fontSize: 14, color: '#64748b', marginTop: 4 },
  logoutBtn: { backgroundColor: '#ef4444', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 8 },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  card: { flexDirection: 'row', backgroundColor: 'rgba(255, 255, 255, 0.9)', padding: 20, borderRadius: 16, marginBottom: 16, alignItems: 'center', borderTopWidth: 4, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  cardEmoji: { fontSize: 30, marginRight: 15 },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#1e1b4b' },
  cardDesc: { fontSize: 13, color: '#64748b', marginTop: 2 }
});