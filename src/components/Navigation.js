import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Search, Brain, Target, Calendar, FileSpreadsheet, LogOut, Users } from 'lucide-react';

const Navigation = ({ currentUser, onLogout, onExcelClick }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Trang chủ', icon: BookOpen },
    { path: '/flashcard', label: 'Flashcard', icon: Brain },
    { path: '/dictionary', label: 'Tra từ', icon: Search },
    { path: '/quiz', label: 'Kiểm tra', icon: Target },
    { path: '/study-plan', label: 'Kế hoạch học', icon: Calendar },
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <h2>📚 Học Tiếng Trung</h2>
          <span className="user-info">Xin chào, {currentUser}!</span>
        </div>
        
        <div className="nav-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          
          <button 
            onClick={onExcelClick}
            className="nav-item excel-btn"
            title="Quản lý file Excel"
          >
            <FileSpreadsheet size={20} />
            <span>Excel</span>
          </button>

          <button 
            onClick={onLogout}
            className="nav-item"
            title="Đăng xuất"
          >
            <LogOut size={20} />
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation; 