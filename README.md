# AI Integration System

Group 6 project — a cross-platform AI application that brings conversational assistance, text summarization, and content generation into one unified system. 

## Team and Roles

| Name                     | Role             |
|--------------------------|------------------|
| Katrena Bantillan        | Team Leader      |
| Honeylyn Montemayor      | Project Manager  |
| Princess Millan Gomisong | Developer        |
| Jihara Cayongcong        | Developer        |
| Sam Cabilin              | QA               |

## Tech Stack

- **Backend:** Node.js, Express, PostgreSQL, JWT authentication, bcrypt password hashing
- **Frontend:** React, Vite, React Router, Axios
- **AI Integration:** OpenRouter API (Llama 3.1 / Auto models)
- **Styling:** Vanilla CSS (Glassmorphism UI)

## Version Roadmap

| Version | Owner | Feature | Platform | Status |
|---------|-------|---------|----------|--------|
| v1.0.0 | Millan | User Authentication | Web | ✅ Merged |
| v1.0.1 | Millan | Auth bug fixes | Web | ✅ Merged |
| v1.1.0 | Jihara | AI Chat Assistant | Web | ✅ Merged |
| **v1.2.0** | **Millan** | **Chat History and Saved Outputs** | **Web** | **✅ Merged** |
| v1.3.0 | Jihara | Text Summarizer and Content Generator | Web | Planned |
| v1.4.0 | Millan | Admin Panel | Web | Planned |
| v1.5.0 | Jihara | Desktop application | Desktop | Planned |
| v1.6.0 | Both developers | Mobile application | Mobile | Planned |

## Current Features (v1.2.0)

- **Authentication:** Secure JWT login and registration.
- **Real AI Chat:** Users can chat with a real AI model via OpenRouter.
- **Chat History:** All conversations and messages are saved to PostgreSQL.
- **Saved Outputs:** Users can bookmark specific AI responses for later reading.
- **Unified UI:** Glassmorphism design applied consistently across Dashboard, Chat, History, Saved, and About pages.

## Contributing Workflow

- Every change goes through a feature branch (e.g., `feature/history-v1.2.0`).
- Each branch opens a Pull Request for QA review.
- QA (Sam) merges the PR after testing and sign-off.
- No direct pushes to `main` (branch protection enforced).
- Commit in logical chunks — no code dumping.
- All changes must be traceable to a GitHub Issue.