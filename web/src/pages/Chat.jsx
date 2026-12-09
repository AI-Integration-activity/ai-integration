import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import '../page_styles/Chat.css';

export default function Chat() {
  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [saved, setSaved] = useState([]);
  const bottomRef = useRef(null);
  const navigate = useNavigate();

  const loadConversations = () => api.get('/chat/conversations').then((r) => setConversations(r.data)).catch(() => {});
  const loadSaved = () => api.get('/chat/saved').then((r) => setSaved(r.data)).catch(() => {});

  useEffect(() => { loadConversations(); loadSaved(); }, []);
  useEffect(() => {
    if (!activeConvId) { setMessages([]); return; }
    api.get(`/chat/conversations/${activeConvId}/messages`).then((r) => setMessages(r.data)).catch(() => {});
  }, [activeConvId]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput('');
    setLoading(true);
    setMessages((m) => [...m, { id: 'tmp', role: 'user', content: text }]);

    try {
      const r = await api.post('/chat', { message: text, conversationId: activeConvId });
      setActiveConvId(r.data.conversationId);
      setMessages((m) => [...m.filter((x) => x.id !== 'tmp'), r.data.userMessage, r.data.aiMessage]);
      loadConversations();
    } catch (e) {
      alert('Failed to send. Check backend.');
      setMessages((m) => m.filter((x) => x.id !== 'tmp'));
    } finally { setLoading(false); }
  };

  const newChat = () => { setActiveConvId(null); setMessages([]); setShowSaved(false); };
  const deleteConv = async (e, id) => {
    e.stopPropagation();
    if (!confirm('Delete this conversation?')) return;
    await api.delete(`/chat/conversations/${id}`);
    if (activeConvId === id) newChat();
    loadConversations();
  };
  const saveOutput = async (content) => {
    const label = prompt('Label for this saved output?', content.slice(0, 40)) || 'Saved Output';
    try { await api.post('/chat/save', { content, label }); loadSaved(); alert('Saved!'); } catch (e) { alert('Save failed'); }
  };
  const unsave = async (id) => { await api.delete(`/chat/saved/${id}`); loadSaved(); };

  return (
    <div className="chat-wrapper">
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">
          <h3>💬 Chats</h3>
          <button onClick={newChat} className="chat-btn chat-btn-new">+ New Chat</button>
          <button onClick={() => { setShowSaved(true); loadSaved(); }} className="chat-btn chat-btn-saved">⭐ Saved ({saved.length})</button>
        </div>
        
        <div className="chat-list">
          {conversations.length === 0 && <p style={{fontSize: 12, opacity: 0.6, padding: 10}}>No chats yet.</p>}
          {conversations.map((c) => (
            <div key={c.id} onClick={() => { setActiveConvId(c.id); setShowSaved(false); }} className={`chat-list-item ${activeConvId === c.id ? 'active' : ''}`}>
              <div>
                <h4>{c.title}</h4>
                <span>{new Date(c.updated_at).toLocaleString()}</span>
              </div>
              <button onClick={(e) => deleteConv(e, c.id)} className="chat-delete-btn">×</button>
            </div>
          ))}
        </div>
        
        <div style={{ padding: 10 }}>
          <button onClick={() => navigate('/dashboard')} className="chat-btn chat-btn-back">← Back</button>
        </div>
      </div>

      <div className="chat-main">
        <div className="chat-header">
          {showSaved ? '⭐ Saved Outputs' : (activeConvId ? 'AI Chat' : 'AI Chat Assistant')} <span style={{marginLeft: 8, fontSize: 12, color: '#888', fontWeight: 'normal'}}>v1.2.0</span>
        </div>

        <div className="chat-messages">
          {showSaved ? (
            saved.length === 0 ? <p>No saved outputs yet.</p> :
            saved.map((s) => (
              <div key={s.id} className="glass-card saved" style={{display: 'block', marginBottom: 16}}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>⭐ {s.label}</div>
                <div style={{ fontSize: 11, color: '#888' }}>{new Date(s.created_at).toLocaleString()}</div>
                <div style={{ margin: '8px 0', whiteSpace: 'pre-wrap' }}>{s.content}</div>
                <button onClick={() => unsave(s.id)} style={{ fontSize: 11, color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>Remove</button>
              </div>
            ))
          ) : messages.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#888', marginTop: 40 }}>
              <h2>👋 Hi! I'm your AI Assistant</h2>
              <p>Send a message to start a conversation.</p>
            </div>
          ) : messages.map((m) => (
            <div key={m.id} className={`chat-bubble-row ${m.role === 'user' ? 'user' : 'ai'}`}>
              <div className={`chat-bubble ${m.role}`}>
                <div>{m.content}</div>
                {m.role === 'assistant' && m.id !== 'tmp' && (
                  <button onClick={() => saveOutput(m.content)} className="chat-save-btn">⭐ Save</button>
                )}
              </div>
            </div>
          ))}
          {loading && <div style={{ color: '#888', fontSize: 13, fontStyle: 'italic' }}>🤔 Thinking...</div>}
          <div ref={bottomRef} />
        </div>

        {!showSaved && (
          <div className="chat-input-area">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="chat-input"
              disabled={loading}
            />
            <button onClick={sendMessage} disabled={loading} className="chat-send-btn">
              {loading ? '...' : 'Send'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}