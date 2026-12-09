import { useNavigate } from 'react-router-dom';
import { APP_VERSION } from '../App';
import '../page_styles/About.css';

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="about-wrapper">
      <div className="about-container">
        <button onClick={() => navigate('/dashboard')} className="btn-back-about">← Back to Dashboard</button>

        <div className="about-glass-card">
          <div className="about-header">
            <h1>ℹ️ About System</h1>
            <p>AI Integration App · {APP_VERSION}</p>
          </div>

          <div className="about-section">
            <h3>System Purpose</h3>
            <p>
              This AI Integration System provides users with a unified platform to interact with a real AI assistant, 
              automatically save their chat history to a secure database, and bookmark important AI-generated outputs 
              for future reference.
            </p>
          </div>

          <div className="about-section">
            <h3>Core Features</h3>
            <ul className="about-list">
              <li>Secure JWT Authentication (v1.0.0)</li>
              <li>Real AI Responses via OpenRouter (v1.2.0)</li>
              <li>Persistent Chat History in PostgreSQL</li>
              <li>Bookmarked Saved Outputs</li>
            </ul>
          </div>

          <div className="about-section">
            <h3>Technology Stack</h3>
            <p>
              <strong>Frontend:</strong> React.js, Vite, React Router, Axios<br/>
              <strong>Backend:</strong> Node.js, Express.js, PostgreSQL<br/>
              <strong>AI Integration:</strong> OpenRouter API (Llama 3.1 / Auto models)
            </p>
          </div>

          <div className="about-footer">
            <p>Developed by Team AI Integration · © 2026</p>
            <p style={{ marginTop: 6, fontSize: 11 }}>Millan, Jihara, Sam, Honeylyn, Katrena</p>
          </div>
        </div>
      </div>
    </div>
  );
}