import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import '../page_styles/Saved.css';

export default function Saved() {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => {
    api.get('/chat/saved').then((r) => setSaved(r.data)).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm('Remove this saved output?')) return;
    await api.delete(`/chat/saved/${id}`);
    load();
  };

  return (
    <div className="list-wrapper">
      <div className="list-container">
        <button onClick={() => navigate('/dashboard')} className="btn-back">← Back to Dashboard</button>
        <h1 className="list-title">⭐ Saved Outputs</h1>
        <p className="list-subtitle">Bookmarked AI replies</p>

        {loading ? <p>Loading...</p> : saved.length === 0 ? (
          <div className="empty-state">
            <h2>⭐</h2>
            <p>No saved outputs yet.</p>
            <button onClick={() => navigate('/chat')}>Chat with AI →</button>
          </div>
        ) : saved.map((s) => (
          <div key={s.id} className="glass-card saved">
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>⭐ {s.label}</h3>
                <span className="meta">{new Date(s.created_at).toLocaleString()}</span>
              </div>
              <p>{s.content}</p>
            </div>
            <button onClick={() => remove(s.id)} className="btn-delete" style={{ background: 'none', color: '#ef4444' }}>🗑 Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}