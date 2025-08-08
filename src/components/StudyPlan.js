import React, { useState, useEffect } from 'react';
import { Calendar, Target, TrendingUp, BookOpen, Clock, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const StudyPlan = ({ vocabularyData, categories, currentUser }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [studyDays, setStudyDays] = useState(7);
  const [wordsPerDay, setWordsPerDay] = useState(10);
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [completedWords, setCompletedWords] = useState([]);
  const [todayProgress, setTodayProgress] = useState(0);

  const generateStudyPlan = () => {
    if (selectedCategories.length === 0) {
      toast.error('Vui lòng chọn ít nhất một chủ đề!');
      return;
    }

    const selectedWords = [];
    selectedCategories.forEach(category => {
      if (category === 'all') {
        selectedWords.push(...vocabularyData);
      } else {
        selectedWords.push(...categories[category]);
      }
    });

    const uniqueWords = selectedWords.filter((word, index, self) => 
      index === self.findIndex(w => w.id === word.id)
    );

    const totalWords = uniqueWords.length;
    const totalDays = Math.ceil(totalWords / wordsPerDay);

    const plan = {
      totalWords,
      totalDays,
      wordsPerDay,
      dailyPlans: []
    };

    for (let day = 1; day <= Math.min(studyDays, totalDays); day++) {
      const startIndex = (day - 1) * wordsPerDay;
      const endIndex = Math.min(startIndex + wordsPerDay, totalWords);
      const dayWords = uniqueWords.slice(startIndex, endIndex);

      plan.dailyPlans.push({
        day,
        words: dayWords,
        completed: false
      });
    }

    setGeneratedPlan(plan);
    toast.success('Đã tạo kế hoạch học tập! 📚');
  };

  const toggleCategory = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const markWordCompleted = (wordId) => {
    if (completedWords.includes(wordId)) {
      setCompletedWords(completedWords.filter(id => id !== wordId));
      setTodayProgress(Math.max(0, todayProgress - 1));
    } else {
      setCompletedWords([...completedWords, wordId]);
      setTodayProgress(todayProgress + 1);
    }
  };

  const getProgressPercentage = () => {
    if (!generatedPlan) return 0;
    const totalWordsInPlan = generatedPlan.dailyPlans.reduce((sum, day) => sum + day.words.length, 0);
    return Math.round((completedWords.length / totalWordsInPlan) * 100);
  };

  const getTodayWords = () => {
    if (!generatedPlan) return [];
    const today = new Date().getDate();
    const dayIndex = (today - 1) % generatedPlan.dailyPlans.length;
    return generatedPlan.dailyPlans[dayIndex]?.words || [];
  };

  const getAIRecommendations = () => {
    const recommendations = [
      {
        title: "Học theo chủ đề",
        description: "Tập trung vào một chủ đề mỗi tuần để dễ nhớ hơn",
        icon: BookOpen
      },
      {
        title: "Ôn tập định kỳ",
        description: "Ôn lại từ vựng cũ sau 1, 3, 7 ngày để ghi nhớ lâu",
        icon: Clock
      },
      {
        title: "Thực hành hàng ngày",
        description: "Dành 15-30 phút mỗi ngày để học từ vựng mới",
        icon: Target
      },
      {
        title: "Sử dụng flashcard",
        description: "Dùng tính năng flashcard để ôn tập hiệu quả",
        icon: TrendingUp
      }
    ];

    return recommendations;
  };

  return (
    <div className="study-plan-container fade-in">
      <div className="study-plan-header">
        <h1>Kế Hoạch Học Tập</h1>
        <p>Tạo lịch trình học tập cá nhân và nhận đề xuất từ AI</p>
      </div>

      <div className="plan-setup">
        <div className="setup-section">
          <h3>Chọn chủ đề học</h3>
          <div className="categories-grid">
            <button
              className={`category-btn ${selectedCategories.includes('all') ? 'active' : ''}`}
              onClick={() => toggleCategory('all')}
            >
              Tất cả từ vựng ({vocabularyData.length})
            </button>
            {Object.entries(categories).map(([category, words]) => (
              <button
                key={category}
                className={`category-btn ${selectedCategories.includes(category) ? 'active' : ''}`}
                onClick={() => toggleCategory(category)}
              >
                {category} ({words.length})
              </button>
            ))}
          </div>
        </div>

        <div className="setup-section">
          <h3>Cài đặt kế hoạch</h3>
          <div className="plan-settings">
            <div className="setting-group">
              <label>Số ngày học:</label>
              <input
                type="number"
                min="1"
                max="30"
                value={studyDays}
                onChange={(e) => setStudyDays(parseInt(e.target.value))}
                className="input"
              />
            </div>
            <div className="setting-group">
              <label>Từ vựng mỗi ngày:</label>
              <input
                type="number"
                min="5"
                max="50"
                value={wordsPerDay}
                onChange={(e) => setWordsPerDay(parseInt(e.target.value))}
                className="input"
              />
            </div>
          </div>
        </div>

        <button onClick={generateStudyPlan} className="btn generate-btn">
          <Calendar size={20} />
          Tạo kế hoạch học tập
        </button>
      </div>

      {generatedPlan && (
        <div className="plan-overview">
          <div className="plan-stats">
            <div className="stat-card">
              <BookOpen size={24} />
              <div>
                <div className="stat-value">{generatedPlan.totalWords}</div>
                <div className="stat-label">Từ vựng</div>
              </div>
            </div>
            <div className="stat-card">
              <Calendar size={24} />
              <div>
                <div className="stat-value">{generatedPlan.totalDays}</div>
                <div className="stat-label">Ngày học</div>
              </div>
            </div>
            <div className="stat-card">
              <Target size={24} />
              <div>
                <div className="stat-value">{generatedPlan.wordsPerDay}</div>
                <div className="stat-label">Từ/ngày</div>
              </div>
            </div>
            <div className="stat-card">
              <TrendingUp size={24} />
              <div>
                <div className="stat-value">{getProgressPercentage()}%</div>
                <div className="stat-label">Tiến độ</div>
              </div>
            </div>
          </div>

          <div className="today-section">
            <h3>Hôm nay - Ngày 1</h3>
            <div className="today-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${(todayProgress / getTodayWords().length) * 100}%` }}
                ></div>
              </div>
              <span>{todayProgress} / {getTodayWords().length} từ đã hoàn thành</span>
            </div>

            <div className="today-words">
              {getTodayWords().map((word) => (
                <div 
                  key={word.id} 
                  className={`word-item ${completedWords.includes(word.id) ? 'completed' : ''}`}
                  onClick={() => markWordCompleted(word.id)}
                >
                  <div className="word-content">
                    <div className="word-chinese">{word.chinese}</div>
                    <div className="word-pinyin">{word.pinyin}</div>
                    <div className="word-vietnamese">{word.vietnamese}</div>
                  </div>
                  <CheckCircle 
                    size={20} 
                    className={completedWords.includes(word.id) ? 'checked' : 'unchecked'} 
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="ai-recommendations">
        <h3>Đề xuất học tập từ AI</h3>
        <div className="recommendations-grid">
          {getAIRecommendations().map((rec, index) => {
            const Icon = rec.icon;
            return (
              <div key={index} className="recommendation-card">
                <Icon size={24} className="rec-icon" />
                <h4>{rec.title}</h4>
                <p>{rec.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StudyPlan; 