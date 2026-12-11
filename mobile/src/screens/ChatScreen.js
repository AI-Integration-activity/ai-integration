import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, 
  KeyboardAvoidingView, Platform, Alert, ScrollView, Keyboard 
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import api from '../api';

export default function ChatScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [saved, setSaved] = useState([]);
  const [showSidebar, setShowSidebar] = useState(false);
  const flatListRef = useRef();

  const loadConversations = () => api.get('/chat/conversations').then((r) => setConversations(r.data)).catch(() => {});
  const loadSaved = () => api.get('/chat/saved').then((r) => setSaved(r.data)).catch(() => {});

  useEffect(() => {
    loadConversations();
    loadSaved();
  }, []);

  useEffect(() => {
    if (!activeConvId) { setMessages([]); return; }
    api.get(`/chat/conversations/${activeConvId}/messages`).then((r) => setMessages(r.data)).catch(() => {});
  }, [activeConvId]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const text = input;
    setInput('');
    setMessages((prev) => [...prev, { id: 'tmp', role: 'user', content: text }]);
    setLoading(true);

    try {
      const res = await api.post('/chat', { message: text, conversationId: activeConvId });
      setActiveConvId(res.data.conversationId);
      setMessages((prev) => [...prev.filter(m => m.id !== 'tmp'), res.data.userMessage, res.data.aiMessage]);
      loadConversations();
    } catch (e) {
      Alert.alert('Error', 'Failed to send message');
      setMessages((prev) => prev.filter(m => m.id !== 'tmp'));
    } finally {
      setLoading(false);
    }
  };

  const saveOutput = async (content) => {
    try {
      await api.post('/chat/save', { content, label: 'Saved from Mobile' });
      loadSaved();
      Alert.alert('Success', 'Output saved!');
    } catch (e) { Alert.alert('Error', 'Failed to save output'); }
  };

  const deleteConv = async (id) => {
    Alert.alert('Delete', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        await api.delete(`/chat/conversations/${id}`);
        if (activeConvId === id) { setActiveConvId(null); setMessages([]); }
        loadConversations();
      }}
    ]);
  };

  const newChat = () => { setActiveConvId(null); setMessages([]); setShowSaved(false); setShowSidebar(false); };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <View style={{ flex: 1, flexDirection: 'row' }}>
          {showSidebar && (
            <View style={[styles.sidebar, { paddingTop: insets.top || 15 }]}>
              <Text style={styles.sidebarTitle}>💬 Chats</Text>
              <TouchableOpacity style={styles.sidebarBtnNew} onPress={newChat}>
                <Text style={styles.sidebarBtnText}>+ New Chat</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.sidebarBtnSaved} onPress={() => { setShowSaved(true); setShowSidebar(false); loadSaved(); }}>
                <Text style={styles.sidebarBtnText}>⭐ Saved ({saved.length})</Text>
              </TouchableOpacity>
              
              <ScrollView style={{ flex: 1, marginTop: 10 }}>
                {conversations.map((c) => (
                  <TouchableOpacity key={c.id} style={[styles.sidebarItem, activeConvId === c.id && styles.sidebarItemActive]} 
                    onPress={() => { setActiveConvId(c.id); setShowSaved(false); setShowSidebar(false); }}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.sidebarItemText} numberOfLines={1}>{c.title}</Text>
                      <Text style={styles.sidebarItemDate}>{new Date(c.updated_at).toLocaleDateString()}</Text>
                    </View>
                    <TouchableOpacity onPress={() => deleteConv(c.id)}>
                      <Text style={{ color: '#ef4444', fontSize: 18, padding: 5 }}>×</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              
              <TouchableOpacity style={styles.sidebarBtnBack} onPress={() => setShowSidebar(false)}>
                <Text style={styles.sidebarBtnText}>← Close Sidebar</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={{ flex: 1 }}>
            {/* Top Bar */}
            <View style={styles.topBar}>
              <TouchableOpacity onPress={() => setShowSidebar(true)} style={{ padding: 10 }}>
                <Text style={{ fontSize: 24, color: '#1e1b4b' }}>☰</Text>
              </TouchableOpacity>
              <Text style={styles.topBarTitle}>{showSaved ? '⭐ Saved' : (activeConvId ? 'AI Chat' : 'New Chat')}</Text>
              <TouchableOpacity onPress={() => { setShowSaved(false); newChat(); }} style={{ padding: 10 }}>
                <Text style={{ fontSize: 24, color: '#8b5cf6' }}>+</Text>
              </TouchableOpacity>
            </View>

            {/* Chat Area */}
            {showSaved ? (
              <FlatList
                data={saved}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ padding: 15, paddingBottom: 20 }}
                renderItem={({ item }) => (
                  <View style={styles.savedCard}>
                    <Text style={styles.savedLabel}>⭐ {item.label}</Text>
                    <Text style={styles.savedContent}>{item.content}</Text>
                  </View>
                )}
              />
            ) : (
              <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                contentContainerStyle={{ padding: 15, paddingBottom: 20 }}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                renderItem={({ item }) => (
                  <View style={[styles.bubbleRow, item.role === 'user' ? styles.userRow : styles.aiRow]}>
                    <View style={[styles.bubble, item.role === 'user' ? styles.userBubble : styles.aiBubble]}>
                      <Text style={item.role === 'user' ? styles.userText : styles.aiText}>{item.content}</Text>
                      {item.role === 'assistant' && item.id !== 'tmp' && (
                        <TouchableOpacity onPress={() => saveOutput(item.content)}>
                          <Text style={styles.saveBtn}>⭐ Save</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                )}
                ListEmptyComponent={
                  <View style={{ alignItems: 'center', marginTop: 50 }}>
                    <Text style={{ fontSize: 40, marginBottom: 10 }}>👋</Text>
                    <Text style={{ color: '#64748b' }}>Send a message to start.</Text>
                  </View>
                }
              />
            )}

            {/* Input Area */}
            {!showSaved && (
              <View style={[styles.inputRow, { paddingBottom: Math.max(insets.bottom, 10) }]}>
                <TextInput 
                  style={styles.input} 
                  value={input} 
                  onChangeText={setInput} 
                  placeholder="Type a message..." 
                  editable={!loading} 
                  multiline
                  maxLength={500}
                />
                <TouchableOpacity style={styles.sendBtn} onPress={sendMessage} disabled={loading}>
                  <Text style={{ color: '#fff', fontWeight: 'bold' }}>{loading ? '...' : 'Send'}</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  sidebar: { width: '80%', maxWidth: 300, backgroundColor: '#1e1b4b', padding: 15, position: 'absolute', height: '100%', zIndex: 10 },
  sidebarTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  sidebarBtnNew: { backgroundColor: '#8b5cf6', padding: 12, borderRadius: 8, marginBottom: 10, alignItems: 'center' },
  sidebarBtnSaved: { backgroundColor: '#f59e0b', padding: 12, borderRadius: 8, marginBottom: 10, alignItems: 'center' },
  sidebarBtnBack: { backgroundColor: 'rgba(255,255,255,0.1)', padding: 12, borderRadius: 8, marginTop: 10, alignItems: 'center' },
  sidebarBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  sidebarItem: { padding: 10, borderRadius: 8, marginBottom: 5, flexDirection: 'row', alignItems: 'center' },
  sidebarItemActive: { backgroundColor: '#374151' },
  sidebarItemText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  sidebarItemDate: { color: '#9ca3af', fontSize: 11, marginTop: 3 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 5, height: 50, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#e2e8f0' },
  topBarTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e1b4b' },
  bubbleRow: { width: '100%', marginVertical: 5 },
  userRow: { alignItems: 'flex-end' },
  aiRow: { alignItems: 'flex-start' },
  bubble: { padding: 15, borderRadius: 20, maxWidth: '85%' },
  userBubble: { backgroundColor: '#8b5cf6', borderBottomRightRadius: 5 },
  aiBubble: { backgroundColor: '#fff', borderBottomLeftRadius: 5, borderWidth: 1, borderColor: '#e2e8f0' },
  userText: { color: '#fff', fontSize: 15 },
  aiText: { color: '#1e293b', fontSize: 15, lineHeight: 22 },
  saveBtn: { color: '#f59e0b', fontWeight: 'bold', marginTop: 10, fontSize: 13 },
  inputRow: { flexDirection: 'row', paddingHorizontal: 10, paddingTop: 10, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#e2e8f0', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#f1f5f9', borderRadius: 20, paddingHorizontal: 15, paddingTop: 12, paddingBottom: 12, marginRight: 10, maxHeight: 100 },
  sendBtn: { backgroundColor: '#8b5cf6', borderRadius: 25, justifyContent: 'center', height: 45, paddingHorizontal: 20 },
  savedCard: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  savedLabel: { fontWeight: 'bold', color: '#1e1b4b', fontSize: 15, marginBottom: 5 },
  savedContent: { color: '#334155', fontSize: 14, lineHeight: 20 }
});