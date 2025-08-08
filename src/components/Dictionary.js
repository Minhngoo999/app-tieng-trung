import React, { useState, useEffect } from 'react';
import { Search, MessageSquare, Copy, Volume2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Dictionary = ({ vocabularyData, currentUser }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedWord, setSelectedWord] = useState(null);
  const [aiSentence, setAiSentence] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
      return;
    }

    const results = vocabularyData.filter(word => 
      word.vietnamese.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.chinese.includes(searchTerm) ||
      word.pinyin.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSearchResults(results);
  }, [searchTerm, vocabularyData]);

  const handleWordSelect = (word) => {
    setSelectedWord(word);
    setAiSentence('');
  };

  const generateSentence = async () => {
    if (!selectedWord) return;

    setIsGenerating(true);
    
    // Simulate AI response
    setTimeout(() => {
      const sentences = [
        `我${selectedWord.chinese}。 (Tôi ${selectedWord.vietnamese}.)`,
        `你${selectedWord.chinese}吗？ (Bạn có ${selectedWord.vietnamese} không?)`,
        `这个${selectedWord.chinese}很好。 (Cái này ${selectedWord.vietnamese} rất tốt.)`,
        `请${selectedWord.chinese}。 (Xin ${selectedWord.vietnamese}.)`,
        `我喜欢${selectedWord.chinese}。 (Tôi thích ${selectedWord.vietnamese}.)`
      ];
      
      const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];
      setAiSentence(randomSentence);
      setIsGenerating(false);
      toast.success('Đã tạo câu mẫu! 📝');
    }, 1500);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Đã sao chép! 📋');
  };

  return (
    <div className="dictionary-container fade-in">
      <div className="dictionary-header">
        <h1>Tra Từ Điển</h1>
        <p>Tìm kiếm từ vựng và tạo câu mẫu với AI</p>
      </div>

      <div className="search-section">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Nhập từ tiếng Việt, chữ Hán hoặc phiên âm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="dictionary-content">
        <div className="search-results">
          <h3>Kết quả tìm kiếm ({searchResults.length})</h3>
          
          {searchResults.length > 0 ? (
            <div className="results-grid">
              {searchResults.map((word) => (
                <div 
                  key={word.id} 
                  className={`result-card ${selectedWord?.id === word.id ? 'selected' : ''}`}
                  onClick={() => handleWordSelect(word)}
                >
                  <div className="word-chinese">{word.chinese}</div>
                  <div className="word-pinyin">{word.pinyin}</div>
                  <div className="word-vietnamese">{word.vietnamese}</div>
                  <div className="word-category">{word.category}</div>
                </div>
              ))}
            </div>
          ) : searchTerm && (
            <div className="no-results">
              <p>Không tìm thấy từ vựng nào phù hợp</p>
            </div>
          )}
        </div>

        {selectedWord && (
          <div className="word-detail">
            <div className="detail-header">
              <h3>Chi tiết từ vựng</h3>
            </div>

            <div className="detail-content">
              <div className="detail-row">
                <span className="detail-label">Chữ Hán:</span>
                <span className="detail-value chinese-text">{selectedWord.chinese}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Phiên âm:</span>
                <span className="detail-value">{selectedWord.pinyin}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Nghĩa tiếng Việt:</span>
                <span className="detail-value">{selectedWord.vietnamese}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Chủ đề:</span>
                <span className="detail-value">{selectedWord.category}</span>
              </div>
              {selectedWord.note && (
                <div className="detail-row">
                  <span className="detail-label">Ghi chú:</span>
                  <span className="detail-value note-text">{selectedWord.note}</span>
                </div>
              )}
            </div>

            <div className="ai-section">
              <div className="ai-header">
                <MessageSquare size={20} />
                <h4>AI Tạo Câu Mẫu</h4>
                <button 
                  onClick={generateSentence}
                  disabled={isGenerating}
                  className="btn"
                >
                  {isGenerating ? 'Đang tạo...' : 'Tạo câu mẫu'}
                </button>
              </div>

              {aiSentence && (
                <div className="ai-sentence">
                  <div className="sentence-text">{aiSentence}</div>
                  <div className="sentence-actions">
                    <button 
                      onClick={() => copyToClipboard(aiSentence)}
                      className="btn btn-secondary"
                    >
                      <Copy size={16} />
                      Sao chép
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dictionary; 