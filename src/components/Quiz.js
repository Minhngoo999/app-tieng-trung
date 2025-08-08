import React, { useState, useEffect } from 'react';
import { Target, Users, RotateCcw, Check, X, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';

const Quiz = ({ vocabularyData, categories, currentUser, socket }) => {
  const [quizMode, setQuizMode] = useState('single');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const generateQuestions = () => {
    let wordPool = selectedCategory === 'all' ? vocabularyData : categories[selectedCategory] || [];
    
    const shuffled = wordPool.sort(() => 0.5 - Math.random());
    const selectedWords = shuffled.slice(0, 10);
    
    const questionList = selectedWords.map((word, index) => {
      const questionTypes = ['vietnamese', 'chinese', 'pinyin'];
      const questionType = questionTypes[Math.floor(Math.random() * questionTypes.length)];
      
      let question, correctAnswer, options;
      
      switch (questionType) {
        case 'vietnamese':
          question = `"${word.vietnamese}" nghĩa là gì?`;
          correctAnswer = word.chinese;
          options = generateOptions(word.chinese, wordPool.map(w => w.chinese));
          break;
        case 'chinese':
          question = `"${word.chinese}" nghĩa là gì?`;
          correctAnswer = word.vietnamese;
          options = generateOptions(word.vietnamese, wordPool.map(w => w.vietnamese));
          break;
        case 'pinyin':
          question = `"${word.chinese}" đọc như thế nào?`;
          correctAnswer = word.pinyin;
          options = generateOptions(word.pinyin, wordPool.map(w => w.pinyin));
          break;
        default:
          question = `"${word.vietnamese}" nghĩa là gì?`;
          correctAnswer = word.chinese;
          options = generateOptions(word.chinese, wordPool.map(w => w.chinese));
      }
      
      return {
        id: index,
        question,
        correctAnswer,
        options,
        word,
        type: questionType
      };
    });
    
    setQuestions(questionList);
    setCurrentIndex(0);
    setCurrentQuestion(questionList[0]);
  };

  const generateOptions = (correct, allAnswers) => {
    const options = [correct];
    const filtered = allAnswers.filter(ans => ans !== correct);
    const shuffled = filtered.sort(() => 0.5 - Math.random());
    
    for (let i = 0; i < 3 && i < shuffled.length; i++) {
      options.push(shuffled[i]);
    }
    
    return options.sort(() => 0.5 - Math.random());
  };

  const startGame = () => {
    setGameStarted(true);
    setGameFinished(false);
    setScore(0);
    toast.success('Bắt đầu trò chơi! 🎮');
  };

  const handleAnswer = (answer) => {
    const correct = answer === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowAnswer(true);
    
    if (correct) {
      setScore(score + 1);
      toast.success('Đúng rồi! 🎉');
    } else {
      toast.error('Sai rồi! 💪');
    }
    
    setTimeout(() => {
      nextQuestion();
    }, 2000);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentQuestion(questions[currentIndex + 1]);
      setShowAnswer(false);
      setIsCorrect(null);
    } else {
      endGame();
    }
  };

  const endGame = () => {
    setGameFinished(true);
    setGameStarted(false);
    const percentage = Math.round((score / questions.length) * 100);
    toast.success(`Trò chơi kết thúc! Điểm: ${score}/${questions.length} (${percentage}%)`);
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameFinished(false);
    setScore(0);
    setCurrentQuestion(null);
    setQuestions([]);
    setCurrentIndex(0);
    setShowAnswer(false);
    setIsCorrect(null);
  };

  return (
    <div className="quiz-container fade-in">
      <div className="quiz-header">
        <h1>Kiểm Tra Kiến Thức</h1>
        <p>Thử thách bản thân với các câu hỏi tương tác</p>
      </div>

      {!gameStarted && (
        <div className="quiz-setup">
          <div className="setup-section">
            <h3>Chọn chủ đề</h3>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="select-input"
            >
              <option value="all">Tất cả từ vựng</option>
              {Object.entries(categories).map(([category, words]) => (
                <option key={category} value={category}>
                  {category} ({words.length} từ)
                </option>
              ))}
            </select>
          </div>

          <button onClick={startGame} className="btn start-btn">
            Bắt đầu trò chơi
          </button>
        </div>
      )}

      {gameStarted && currentQuestion && (
        <div className="quiz-game">
          <div className="game-header">
            <div className="game-info">
              <span>Câu hỏi {currentIndex + 1} / {questions.length}</span>
              <span>Điểm: {score}</span>
            </div>
          </div>

          <div className="question-card">
            <h3 className="question-text">{currentQuestion.question}</h3>
            
            <div className="options-grid">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={showAnswer}
                  className={`option-btn ${
                    showAnswer 
                      ? option === currentQuestion.correctAnswer 
                        ? 'correct' 
                        : 'incorrect'
                      : ''
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            {showAnswer && (
              <div className="answer-feedback">
                <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
                  {isCorrect ? (
                    <>
                      <Check size={20} />
                      Đúng rồi!
                    </>
                  ) : (
                    <>
                      <X size={20} />
                      Sai rồi! Đáp án đúng: {currentQuestion.correctAnswer}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {gameFinished && (
        <div className="game-results">
          <div className="results-header">
            <Trophy size={40} />
            <h2>Kết quả trò chơi</h2>
          </div>

          <div className="single-results">
            <div className="result-stat">
              <span>Điểm số:</span>
              <span className="result-value">{score}/{questions.length}</span>
            </div>
            <div className="result-stat">
              <span>Độ chính xác:</span>
              <span className="result-value">{Math.round((score / questions.length) * 100)}%</span>
            </div>
          </div>

          <button onClick={resetGame} className="btn">
            <RotateCcw size={16} />
            Chơi lại
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz; 