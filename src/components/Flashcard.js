import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';

const Flashcard = ({ vocabularyData, categories, currentUser, socket }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredWords, setFilteredWords] = useState(vocabularyData);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredWords(vocabularyData);
    } else {
      setFilteredWords(categories[selectedCategory] || []);
    }
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [selectedCategory, vocabularyData, categories]);

  const currentWord = filteredWords[currentIndex];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentIndex < filteredWords.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    toast('Đã reset bài học! 🔄');
  };

  return (
    <div className="flashcard-page fade-in">
      <div className="flashcard-header">
        <h1>Flashcard Học Từ Vựng</h1>
        
        <div className="flashcard-controls">
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="select-input"
          >
            <option value="all">Tất cả từ vựng</option>
            {Object.entries(categories).map(([category, words]) => (
              <option key={category} value={category}>
                {category} ({words.length})
              </option>
            ))}
          </select>
        </div>

        <div className="progress-info">
          <span>Từ {currentIndex + 1} / {filteredWords.length}</span>
          <button onClick={handleReset} className="btn btn-secondary">
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </div>

      {currentWord && (
        <div className="flashcard-content">
          <div className="flashcard" onClick={handleFlip}>
            <div className={`flashcard-inner ${isFlipped ? 'flipped' : ''}`}>
              <div className="flashcard-front">
                <div className="chinese-text">{currentWord.chinese}</div>
                <div className="pinyin-text">{currentWord.pinyin}</div>
                <div className="card-hint">Nhấp để xem nghĩa</div>
              </div>
              
              <div className="flashcard-back">
                <div className="vietnamese-text">{currentWord.vietnamese}</div>
                <div className="pinyin-text">{currentWord.pinyin}</div>
                {currentWord.note && (
                  <div className="word-note">
                    <strong>Ghi chú:</strong> {currentWord.note}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flashcard-actions">
            <button 
              onClick={handlePrevious} 
              disabled={currentIndex === 0}
              className="btn btn-secondary"
            >
              <ChevronLeft size={20} />
              Trước
            </button>

            <button 
              onClick={handleNext} 
              disabled={currentIndex === filteredWords.length - 1}
              className="btn btn-secondary"
            >
              Sau
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}

      {filteredWords.length === 0 && (
        <div className="empty-state">
          <h3>Không có từ vựng nào trong chủ đề này</h3>
          <p>Hãy chọn chủ đề khác để bắt đầu học</p>
        </div>
      )}
    </div>
  );
};

export default Flashcard; 