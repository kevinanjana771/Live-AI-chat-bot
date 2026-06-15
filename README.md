# 🤖 Live AI Chat Bot

A real-time AI chatbot with a premium glassmorphism UI, powered by OpenAI's GPT-4o-mini model and a Flask backend.

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.x-000000?style=flat&logo=flask&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-412991?style=flat&logo=openai&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## ✨ Features

- 💬 Real-time AI-powered conversations using OpenAI GPT-4o-mini
- 🎨 Premium dark-themed glassmorphism UI with animated background orbs
- ⌨️ Typing indicator with bouncing dot animation
- 📱 Fully responsive design (mobile & desktop)
- 🔒 XSS protection with HTML escaping
- ⚡ Enter key support for quick messaging

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Python 3.10+** | Runtime environment |
| **Flask** | Lightweight web framework for the REST API |
| **Flask-CORS** | Cross-Origin Resource Sharing support |
| **OpenAI Python SDK** | Interface with OpenAI's GPT models |
| **python-dotenv** | Environment variable management |

### Frontend
| Technology | Purpose |
|---|---|
| **HTML5** | Page structure and semantic markup |
| **CSS3** | Styling with custom properties, glassmorphism, animations |
| **JavaScript (ES6+)** | Client-side logic, DOM manipulation, Fetch API |
| **Google Fonts (Inter)** | Modern typography |

---

## 📁 Folder Structure

```
AI chat bot/
├── backend/
│   ├── .env                # API keys (not tracked by git)
│   ├── app.py              # Flask server & /chat API endpoint
│   └── requirements.txt    # Python dependencies
│
├── frontend/
│   ├── index.html          # Main HTML page
│   ├── style.css           # All styles (glassmorphism, animations, responsive)
│   └── script.js           # Chat logic (send/receive messages, typing indicator)
│
├── .gitignore              # Ignored files (.env, .venv, __pycache__)
└── README.md               # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.10 or higher
- An [OpenAI API key](https://platform.openai.com/api-keys)

### 1. Clone the repository

```bash
git clone https://github.com/kevinanjana771/Live-AI-chat-bot.git
cd Live-AI-chat-bot
```

### 2. Set up the backend

```bash
# Create a virtual environment
python -m venv .venv
source .venv/bin/activate        # macOS / Linux
# .venv\Scripts\activate         # Windows

# Install dependencies
pip install -r backend/requirements.txt
```

### 3. Configure your API key

Create a `.env` file inside the `backend/` folder:

```env
OPENAI_API_KEY=your-openai-api-key-here
```

### 4. Run the backend server

```bash
python backend/app.py
```

The API server will start at `http://127.0.0.1:5000`

### 5. Open the frontend

Open `frontend/index.html` directly in your browser, or serve it with:

```bash
python -m http.server 8080 --directory frontend
```

Then visit `http://127.0.0.1:8080`

---

## 📡 API Reference

### `POST /chat`

Send a message and get an AI-generated reply.

**Request:**
```json
{
  "message": "Hello, how are you?"
}
```

**Response (200):**
```json
{
  "reply": "I'm doing great! How can I help you today?"
}
```

**Error Response (400 / 500):**
```json
{
  "reply": "Error: <error details>"
}
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
