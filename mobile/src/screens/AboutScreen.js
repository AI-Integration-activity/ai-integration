import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>ℹ️ About System</Text>
      <Text style={styles.version}>v1.4.0 (Mobile)</Text>

      <View style={styles.card}>
        <Text style={styles.title}>System Purpose</Text>
        <Text style={styles.text}>
          This AI Integration System provides users with a unified platform to interact with a real AI assistant, automatically save their chat history to a secure database, and bookmark important AI-generated outputs for future reference.
        </Text>

        <Text style={styles.title}>Core Features</Text>
        <Text style={styles.text}>• Secure JWT Authentication</Text>
        <Text style={styles.text}>• Real AI Responses via OpenRouter</Text>
        <Text style={styles.text}>• Persistent Chat History</Text>
        <Text style={styles.text}>• Bookmarked Saved Outputs</Text>

        <Text style={styles.title}>Technology Stack</Text>
        <Text style={styles.text}>Frontend: React Native, Expo</Text>
        <Text style={styles.text}>Backend: Node.js, Express, PostgreSQL</Text>
        <Text style={styles.text}>AI: OpenRouter API</Text>
      </View>
      <Text style={styles.footer}>Developed by Team AI Integration · © 2026</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3e8ff', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#1e1b4b', marginTop: 10 },
  version: { color: '#64748b', marginBottom: 20 },
  card: { backgroundColor: 'rgba(255, 255, 255, 0.8)', padding: 20, borderRadius: 16 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#1e1b4b', marginTop: 15, marginBottom: 5 },
  text: { color: '#334155', fontSize: 14, lineHeight: 22, marginBottom: 5 },
  footer: { textAlign: 'center', color: '#64748b', marginTop: 30, marginBottom: 50 }
});