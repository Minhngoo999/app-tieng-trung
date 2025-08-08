import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import io from 'socket.io-client';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Room from './components/Room';
import Flashcard from './components/Flashcard';
import Dictionary from './components/Dictionary';
import Quiz from './components/Quiz';
import StudyPlan from './components/StudyPlan';
import ExcelManager from './components/ExcelManager';
import './App.css';

// Khởi tạo Socket.IO connection
const socket = io('http://localhost:5000');

function App() {
  const [currentUser, setCurrentUser] = useState('');
  const [vocabularyData, setVocabularyData] = useState([]);
  const [categories, setCategories] = useState({});
  const [rooms, setRooms] = useState([]);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [showExcelManager, setShowExcelManager] = useState(false);

  useEffect(() => {
    // Kết nối Socket.IO
    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('data-updated', (data) => {
      setVocabularyData(data.vocabularyData);
      setCategories(data.categories);
    });

    socket.on('user-joined', (data) => {
      console.log(`${data.userName} joined the room`);
    });

    socket.on('user-left', (data) => {
      console.log(`${data.userName} left the room`);
    });

    socket.on('new-message', (message) => {
      console.log('New message:', message);
    });

    // Load dữ liệu ban đầu
    fetchVocabularyData();

    return () => {
      socket.disconnect();
    };
  }, []);

  const fetchVocabularyData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/vocabulary');
      const data = await response.json();
      setVocabularyData(data.vocabularyData);
      setCategories(data.categories);
    } catch (error) {
      console.error('Error fetching vocabulary data:', error);
    }
  };

  const handleDataUpdate = (data) => {
    setVocabularyData(data.vocabularyData);
    setCategories(data.categories);
    setShowExcelManager(false);
  };

  const handleUserLogin = (userName) => {
    setCurrentUser(userName);
    localStorage.setItem('currentUser', userName);
  };

  const handleLogout = () => {
    setCurrentUser('');
    setCurrentRoom(null);
    localStorage.removeItem('currentUser');
  };

  // Kiểm tra user đã đăng nhập
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(savedUser);
    }
  }, []);

  if (!currentUser) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h1>📚 Học Tiếng Trung</h1>
          <p>Nhập tên của bạn để bắt đầu</p>
          <input
            type="text"
            placeholder="Tên của bạn"
            className="input"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                handleUserLogin(e.target.value.trim());
              }
            }}
          />
          <button 
            className="btn"
            onClick={() => {
              const input = document.querySelector('.login-card input');
              if (input.value.trim()) {
                handleUserLogin(input.value.trim());
              }
            }}
          >
            Bắt đầu
          </button>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Navigation 
          currentUser={currentUser}
          onLogout={handleLogout}
          onExcelClick={() => setShowExcelManager(true)}
        />
        <div className="container" style={{ paddingTop: '90px' }}>
          {showExcelManager ? (
            <ExcelManager onDataUpdate={handleDataUpdate} />
          ) : (
            <Routes>
              <Route path="/" element={
                <Home 
                  vocabularyData={vocabularyData} 
                  categories={categories}
                  currentUser={currentUser}
                  socket={socket}
                />
              } />
              <Route path="/room/:roomId" element={
                <Room 
                  vocabularyData={vocabularyData}
                  categories={categories}
                  currentUser={currentUser}
                  socket={socket}
                />
              } />
              <Route path="/flashcard" element={
                <Flashcard 
                  vocabularyData={vocabularyData}
                  categories={categories}
                  currentUser={currentUser}
                  socket={socket}
                />
              } />
              <Route path="/dictionary" element={
                <Dictionary 
                  vocabularyData={vocabularyData}
                  currentUser={currentUser}
                />
              } />
              <Route path="/quiz" element={
                <Quiz 
                  vocabularyData={vocabularyData}
                  categories={categories}
                  currentUser={currentUser}
                  socket={socket}
                />
              } />
              <Route path="/study-plan" element={
                <StudyPlan 
                  vocabularyData={vocabularyData}
                  categories={categories}
                  currentUser={currentUser}
                />
              } />
            </Routes>
          )}
        </div>
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App; 