import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Brain, Target, Calendar, Users, Trophy, TrendingUp, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const Home = ({ vocabularyData, categories, currentUser, socket }) => {
  const [rooms, setRooms] = useState([]);
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/rooms');
      const data = await response.json();
      setRooms(data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const createRoom = async () => {
    if (!newRoomName.trim()) {
      toast.error('Vui lòng nhập tên phòng!');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          roomName: newRoomName,
          hostName: currentUser
        }),
      });

      const data = await response.json();
      
      if (data.roomId) {
        toast.success('Đã tạo phòng thành công!');
        setShowCreateRoom(false);
        setNewRoomName('');
        fetchRooms();
      }
    } catch (error) {
      toast.error('Có lỗi khi tạo phòng!');
    }
  };

  const joinRoom = (roomId) => {
    socket.emit('join-room', { roomId, userName: currentUser });
    window.location.href = `/room/${roomId}`;
  };

  const totalWords = vocabularyData.length;
  const totalCategories = Object.keys(categories).length;

  const features = [
    {
      icon: Brain,
      title: 'Flashcard',
      description: 'Học từ vựng với flashcard tương tác',
      path: '/flashcard',
      color: '#667eea'
    },
    {
      icon: Search,
      title: 'Tra từ',
      description: 'Tìm kiếm và tra cứu từ vựng nhanh chóng',
      path: '/dictionary',
      color: '#764ba2'
    },
    {
      icon: Target,
      title: 'Kiểm tra',
      description: 'Thử thách kiến thức với các bài quiz',
      path: '/quiz',
      color: '#f093fb'
    },
    {
      icon: Calendar,
      title: 'Kế hoạch học',
      description: 'Lập kế hoạch học tập cá nhân',
      path: '/study-plan',
      color: '#4facfe'
    }
  ];

  const stats = [
    { icon: BookOpen, label: 'Tổng từ vựng', value: totalWords },
    { icon: Users, label: 'Chủ đề', value: totalCategories },
    { icon: Trophy, label: 'Phòng học', value: rooms.length },
    { icon: TrendingUp, label: 'Người online', value: '0' }
  ];

  return (
    <div className="home fade-in">
      <div className="hero-section">
        <h1 className="hero-title">Chào mừng đến với ứng dụng học tiếng Trung!</h1>
        <p className="hero-subtitle">
          Học tiếng Trung hiệu quả với AI và real-time collaboration
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card">
              <Icon size={24} className="stat-icon" />
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rooms-section">
        <div className="section-header">
          <h2>Phòng Học</h2>
          <button 
            onClick={() => setShowCreateRoom(true)}
            className="btn"
          >
            <Plus size={16} />
            Tạo phòng mới
          </button>
        </div>

        {showCreateRoom && (
          <div className="create-room-modal">
            <div className="modal-content">
              <h3>Tạo phòng học mới</h3>
              <input
                type="text"
                placeholder="Tên phòng"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                className="input"
              />
              <div className="modal-actions">
                <button onClick={createRoom} className="btn">
                  Tạo phòng
                </button>
                <button 
                  onClick={() => setShowCreateRoom(false)}
                  className="btn btn-secondary"
                >
                  Hủy
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="rooms-grid">
          {rooms.map((room) => (
            <div key={room.id} className="room-card">
              <div className="room-info">
                <h3>{room.name}</h3>
                <p>Chủ phòng: {room.host}</p>
                <p>Thành viên: {room.userCount}</p>
              </div>
              <button 
                onClick={() => joinRoom(room.id)}
                className="btn"
              >
                Tham gia
              </button>
            </div>
          ))}
        </div>

        {rooms.length === 0 && (
          <div className="empty-state">
            <p>Chưa có phòng học nào. Hãy tạo phòng đầu tiên!</p>
          </div>
        )}
      </div>

      <div className="features-section">
        <h2 className="section-title">Tính năng chính</h2>
        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link key={index} to={feature.path} className="feature-card">
                <div className="feature-icon" style={{ backgroundColor: feature.color }}>
                  <Icon size={32} color="white" />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="categories-section">
        <h2 className="section-title">Chủ đề từ vựng</h2>
        <div className="categories-grid">
          {Object.entries(categories).map(([category, words]) => (
            <div key={category} className="category-card">
              <h3 className="category-title">{category}</h3>
              <p className="category-count">{words.length} từ</p>
              <div className="category-preview">
                {words.slice(0, 3).map((word, index) => (
                  <span key={index} className="preview-word">
                    {word.chinese}
                  </span>
                ))}
                {words.length > 3 && <span className="preview-more">...</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home; 