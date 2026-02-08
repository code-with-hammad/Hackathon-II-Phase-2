# Hackathon II Phase 2 - Todo Application

A modern full-stack todo application featuring a sleek neon/glassmorphism UI design and robust backend API.

## 🚀 Features

### Frontend
- Modern UI with neon/glassmorphism design
- Responsive layout for all devices
- Authentication system (Login/Signup)
- Task management (Create, Read, Update, Delete)
- Animated components and transitions
- Dark/light theme support

### Backend
- RESTful API built with FastAPI
- JWT-based authentication
- Secure password hashing
- Database integration with SQLAlchemy
- Comprehensive API documentation

## 🛠️ Tech Stack

### Frontend
- Next.js 14+
- React 18+
- TypeScript
- Tailwind CSS
- Neon/glassmorphism design elements

### Backend
- Python 3.9+
- FastAPI
- SQLAlchemy
- JWT for authentication
- PostgreSQL (or SQLite for development)

## 📦 Installation

### Prerequisites
- Node.js 18+
- Python 3.9+
- Package manager (npm, yarn, or pnpm)

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python main.py
```

## 🔐 Environment Variables

### Frontend
Create a `.env.local` file in the frontend directory:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### Backend
Create a `.env` file in the backend directory:
```env
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
DATABASE_URL=sqlite:///./todo_app.db
```

## 🧪 Testing

Run frontend tests:
```bash
cd frontend
npm run test
```

Run backend tests:
```bash
cd backend
python -m pytest
```

## 🚢 Deployment

### Frontend
```bash
npm run build
npm run start
```

### Backend
For production deployment, use a WSGI/ASGI server like uvicorn:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Hammad (code-with-hammad)

## 🐛 Issues

If you encounter any issues, please open an issue on the GitHub repository.