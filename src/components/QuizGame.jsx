import React, { useState, useEffect } from 'react';
import { HelpCircle, Check, X, Award, RotateCcw, Play } from 'lucide-react';

export default function QuizGame({ vocabularyList }) {
  const [gameState, setGameState] = useState('idle'); // idle, playing, finished
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  // Khởi tạo bộ câu hỏi từ danh sách từ vựng
  const initGame = () => {
    if (!vocabularyList || vocabularyList.length < 3) return;

    const gameQuestions = vocabularyList.map((item, idx) => {
      // 3 loại câu hỏi: 0 (Word -> Meaning), 1 (Meaning -> Word), 2 (Word -> Pinyin)
      const qType = Math.floor(Math.random() * 3);
      let questionText = '';
      let correctAnswer = '';
      let questionValue = '';

      if (qType === 0) {
        questionText = `Từ "${item.word}" có nghĩa là gì?`;
        correctAnswer = item.meaning;
        questionValue = item.word;
      } else if (qType === 1) {
        questionText = `Từ nào có nghĩa là "${item.meaning}"?`;
        correctAnswer = item.word;
        questionValue = item.meaning;
      } else {
        questionText = `Phiên âm Pinyin của "${item.word}" là gì?`;
        correctAnswer = item.pinyin;
        questionValue = item.word;
      }

      // Tạo đáp án gây nhiễu
      const options = [correctAnswer];
      const otherItems = vocabularyList.filter((_, i) => i !== idx);
      
      // Xáo trộn list khác để lấy đáp án nhiễu
      const shuffledOthers = [...otherItems].sort(() => 0.5 - Math.random());
      
      for (let i = 0; i < Math.min(3, shuffledOthers.length); i++) {
        let wrongAnswer = '';
        if (qType === 0) wrongAnswer = shuffledOthers[i].meaning;
        else if (qType === 1) wrongAnswer = shuffledOthers[i].word;
        else wrongAnswer = shuffledOthers[i].pinyin;
        
        if (wrongAnswer && !options.includes(wrongAnswer)) {
          options.push(wrongAnswer);
        }
      }

      // Đảm bảo đủ 4 đáp án (hoặc ít hơn nếu list từ vựng quá ít, tối thiểu 3)
      while (options.length < Math.min(4, vocabularyList.length)) {
        options.push("Đáp án mẫu " + options.length);
      }

      // Xáo trộn các đáp án
      const shuffledOptions = options.sort(() => 0.5 - Math.random());

      return {
        questionText,
        questionValue,
        correctAnswer,
        options: shuffledOptions
      };
    });

    // Trộn ngẫu nhiên danh sách câu hỏi
    setQuestions(gameQuestions.sort(() => 0.5 - Math.random()));
    setCurrentQuestionIdx(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setGameState('playing');
  };

  const handleAnswerClick = (option) => {
    if (isAnswered) return;
    
    setSelectedAnswer(option);
    setIsAnswered(true);
    
    const isCorrect = option === questions[currentQuestionIdx].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    
    if (currentQuestionIdx + 1 < questions.length) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setGameState('finished');
    }
  };

  if (!vocabularyList || vocabularyList.length < 3) {
    return (
      <div className="quiz-game glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '300px', opacity: 0.8, textAlign: 'center' }}>
        <HelpCircle size={48} style={{ color: 'var(--accent-primary)', marginBottom: '12px' }} />
        <h3>Trắc Nghiệm Ôn Tập</h3>
        <p style={{ maxWidth: '320px', fontSize: '14px', marginTop: '4px' }}>
          Huynh hãy tạo ít nhất 3 từ vựng bên bảng từ vựng trước thì Tuyết Nhi mới có thể thiết lập trò chơi trắc nghiệm này nhé.
        </p>
      </div>
    );
  }

  return (
    <div className="quiz-game glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px', minHeight: '320px', justifyContent: 'center' }}>
      {gameState === 'idle' && (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <HelpCircle size={48} style={{ color: 'var(--accent-primary)', margin: '0 auto 12px auto' }} />
          <h3>Thử Thách Trắc Nghiệm</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Ôn tập nhanh các từ vựng đã tạo. Huynh đã sẵn sàng vượt qua bài khảo sát của Tuyết Nhi chưa?
          </p>
          <button className="btn-frost" onClick={initGame}>
            <Play size={16} /> Bắt Đầu Thử Thách
          </button>
        </div>
      )}

      {gameState === 'playing' && questions.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Tiến trình */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <span>Câu hỏi: {currentQuestionIdx + 1}/{questions.length}</span>
            <span>Điểm số: {score}</span>
          </div>

          {/* Thanh tiến trình */}
          <div style={{ height: '6px', background: 'rgba(0,0,0,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, var(--accent-light), var(--accent-primary))',
              width: `${((currentQuestionIdx + 1) / questions.length) * 100}%`,
              transition: 'width 0.3s ease'
            }}></div>
          </div>

          {/* Câu hỏi */}
          <div style={{ textAlign: 'center', margin: '10px 0' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 600 }}>{questions[currentQuestionIdx].questionText}</h3>
          </div>

          {/* Các đáp án */}
          <div className="quiz-options-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '8px' }}>
            {questions[currentQuestionIdx].options.map((option, idx) => {
              const isCorrect = option === questions[currentQuestionIdx].correctAnswer;
              const isSelected = option === selectedAnswer;

              let btnStyle = {
                padding: '14px',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)',
                background: 'rgba(255, 255, 255, 0.5)',
                fontSize: '15px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              };

              if (isAnswered) {
                if (isCorrect) {
                  btnStyle.background = 'rgba(16, 185, 129, 0.15)';
                  btnStyle.borderColor = '#10b981';
                  btnStyle.color = '#065f46';
                } else if (isSelected) {
                  btnStyle.background = 'rgba(239, 68, 68, 0.15)';
                  btnStyle.borderColor = '#ef4444';
                  btnStyle.color = '#991b1b';
                } else {
                  btnStyle.opacity = 0.5;
                }
              } else {
                btnStyle[':hover'] = {
                  background: 'var(--glass-border)',
                  transform: 'translateY(-2px)'
                };
              }

              return (
                <button 
                  key={idx} 
                  style={btnStyle}
                  onClick={() => handleAnswerClick(option)}
                  disabled={isAnswered}
                  className="quiz-option-btn"
                >
                  {isAnswered && isCorrect && <Check size={16} />}
                  {isAnswered && isSelected && !isCorrect && <X size={16} />}
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {/* Nút tiếp theo */}
          {isAnswered && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button className="btn-frost" onClick={handleNext}>
                {currentQuestionIdx + 1 === questions.length ? 'Xem Kết Quả' : 'Câu Tiếp Theo'}
              </button>
            </div>
          )}
        </div>
      )}

      {gameState === 'finished' && (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <Award size={64} style={{ color: '#eab308', margin: '0 auto 12px auto' }} />
          <h3>Hoàn Thành Bài Kiểm Tra!</h3>
          <p style={{ fontSize: '15px', marginTop: '6px' }}>
            Kết quả của huynh: <strong style={{ color: 'var(--accent-primary)', fontSize: '20px' }}>{score}/{questions.length}</strong> câu đúng.
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '8px 0 20px 0', fontStyle: 'italic' }}>
            {score === questions.length 
              ? 'Tuyết Nhi thật sự khâm phục huynh! Huynh giỏi lắm!' 
              : score >= questions.length / 2 
                ? 'Không tệ, nhưng vẫn cần chăm chỉ học tập thêm đấy nhé!'
                : 'Huynh lười học quá đấy! Mau ôn tập lại từ vựng ngay đi!'}
          </p>
          <button className="btn-frost" onClick={initGame}>
            <RotateCcw size={16} /> Luyện Tập Lại
          </button>
        </div>
      )}

      {/* Style local hover */}
      <style dangerouslySetInnerHTML={{__html: `
        .quiz-option-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.8) !important;
          border-color: #000000 !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        }
      `}} />
    </div>
  );
}
