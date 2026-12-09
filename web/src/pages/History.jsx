import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import '../page_styles/History.css';

export default function History() {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => {
    api.get('/chat/conversations').then((r) => setConversations(r.data)).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const del = async (id) => {
    if (!confirm('Delete this conversation?')) return;
    await api.delete(`/chat/conversations/${id}`);
    setConversations((c) => c.filter((x) => x.id !== id));
  };

  return (
    <div className="list-wrapper">
      <div className="list-container">
        <button onClick={() => navigate('/dashboard')} className="btn-back">← Back to Dashboard</button>
        <h1 className="list-title">📜 Chat History</h1>
        <p className="list-subtitle">All your past conversations</p>

        {loading ? <p>Loading...</p> : conversations.length === 0 ? (
          <div className="empty-state">
            <h2>💭</h2>
            <p>No conversations yet.</p>
            <button onClick={() => navigate('/chat')}>Start a new chat →</button>
          </div>
        ) : (
          conversations.map((c) => (
            <div key={c.id} className="glass-card">
              <div style={{ cursor: 'pointer', flex: 1 }} onClick={() => navigate('/chat')}>
                <h3>{c.title}</h3>
                <span className="meta">{new Date(c.created_at).toLocaleString()} · Updated {new Date(c.updated_at).toLocaleString()}</span>
              </div>
              <button onClick={() => del(c.id)} className="btn-delete">Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}