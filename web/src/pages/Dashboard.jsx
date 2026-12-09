import { useNavigate } from 'react-router-dom';
import { APP_VERSION } from '../App';
import '../page_styles/Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const email = localStorage.getItem('email') || 'User';

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    navigate('/login');
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-header">
        <div>
          <h1>🏠 Dashboard</h1>
          <p>Welcome back, <strong>{email}</strong></p>
        </div>
        <button onClick={logout} className="btn-logout">Logout</button>
      </div>

      <div className="dashboard-grid">
        <Card emoji="💬" title="AI Chat" desc="Chat with AI and save history" onClick={() => navigate('/chat')} color="#8b5cf6" />
        <Card emoji="📜" title="Chat History" desc="View all your past conversations" onClick={() => navigate('/history')} color="#3b82f6" />
        <Card emoji="⭐" title="Saved Outputs" desc="Your bookmarked AI replies" onClick={() => navigate('/saved')} color="#f59e0b" />
        <Card emoji="ℹ️" title="About" desc={`Version ${APP_VERSION}`} onClick={() => navigate('/about')} color="#10b981" />
      </div>

      <p className="dashboard-footer">
        {APP_VERSION} · Built with React + Express + PostgreSQL + OpenRouter
      </p>
    </div>
  );
}

function Card({ emoji, title, desc, onClick, color }) {
  return (
    <div onClick={onClick} className="dashboard-card" style={{ borderTop: `4px solid ${color}` }}>
      <div className="card-icon">{emoji}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}