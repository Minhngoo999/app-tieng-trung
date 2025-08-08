import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Send, Users, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

const Room = ({ vocabularyData, categories, currentUser, socket }) => {
  const { roomId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [room, setRoom] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (socket && roomId) {
      socket.emit('join-room', { roomId, userName: currentUser });

      socket.on('room-joined', (data) => {
        setRoom(data.room);
        setMessages(data.room.messages || []);
        setUsers(data.room.users || []);
      });

      socket.on('new-message', (message) => {
        setMessages(prev => [...prev, message]);
      });

      socket.on('user-joined', (data) => {
        setUsers(prev => [...prev, data.userName]);
        toast.success(`${data.userName} đã tham gia phòng!`);
      });

      socket.on('user-left', (data) => {
        setUsers(prev => prev.filter(user => user !== data.userName));
        toast.info(`${data.userName} đã rời phòng!`);
      });
    }

    return () => {
      if (socket) {
        socket.emit('leave-room', { roomId, userName: currentUser });
      }
    };
  }, [socket, roomId, currentUser]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    socket.emit('send-message', {
      roomId,
      userName: currentUser,
      message: newMessage,
      type: 'text'
    });

    setNewMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="room-container">
      <div className="chat-area">
        <div className="chat-header">
          <h2>{room?.name || 'Phòng học'}</h2>
          <div className="room-info">
            <Users size={16} />
            <span>{users.length} thành viên</span>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((message) => (
            <div 
              key={message.id} 
              className={`message ${message.userName === currentUser ? 'own' : 'other'}`}
            >
              <div className="message-header">
                <span className="user-name">{message.userName}</span>
                <span className="timestamp">
                  {new Date(message.timestamp).toLocaleTimeString('vi-VN')}
                </span>
              </div>
              <div className="message-content">{message.message}</div>
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Nhập tin nhắn..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="input"
          />
          <button onClick={sendMessage} className="btn">
            <Send size={16} />
          </button>
        </div>
      </div>

      <div className="room-sidebar">
        <div className="sidebar-section">
          <h3>Thành viên ({users.length})</h3>
          <div className="users-list">
            {users.map((user, index) => (
              <div key={index} className="user-item">
                <span className="user-name">{user}</span>
                {user === room?.host && <span className="host-badge">Chủ phòng</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="sidebar-section">
          <h3>Từ vựng nhanh</h3>
          <div className="quick-words">
            {vocabularyData.slice(0, 5).map((word) => (
              <div key={word.id} className="quick-word">
                <span className="chinese">{word.chinese}</span>
                <span className="pinyin">{word.pinyin}</span>
                <span className="vietnamese">{word.vietnamese}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Room; 