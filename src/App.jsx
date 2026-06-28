import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles, Key, BookOpen, MessageSquare, PenTool, HelpCircle, Award, Volume2, Globe, Eye, EyeOff } from 'lucide-react';
import { getStoredApiKey, saveApiKey, generateVocabulary, getStoredModel, saveModel, DEFAULT_GEMINI_MODEL, SUPPORTED_GEMINI_MODELS } from './services/gemini';
import ThanhTuyetMascot from './components/ThanhTuyetMascot';
import ChatPanel from './components/ChatPanel';
import PracticePanel from './components/PracticePanel';
import StrokePanel from './components/StrokePanel';
import QuizGame from './components/QuizGame';
import PomodoroTimer from './components/PomodoroTimer';
import StudyCalendar from './components/StudyCalendar';
import RadicalPanel from './components/RadicalPanel';

export default function App() {
  const [apiKey, setApiKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [topic, setTopic] = useState('');
  const [vocabularyList, setVocabularyList] = useState([]);
  const [selectedWord, setSelectedWord] = useState(null);
  const [appState, setAppState] = useState('idle'); // idle, loading, generated, etc.
  const [activeTab, setActiveTab] = useState('vocabulary'); // vocabulary, practice, stroke, chat, quiz
  const [chatHistory, setChatHistory] = useState([]);
  const [showTraditional, setShowTraditional] = useState(false);
  const [modelName, setModelName] = useState(DEFAULT_GEMINI_MODEL);
  const [showApiKey, setShowApiKey] = useState(false);

  // Khởi tạo API Key từ LocalStorage
  useEffect(() => {
    const key = getStoredApiKey();
    if (key) {
      setApiKey(key);
    } else {
      setShowKeyInput(true);
    }

    const storedModel = getStoredModel();
    setModelName(storedModel);

    // Đọc từ vựng cũ nếu có trong session/local storage để giữ trạng thái
    const savedVocab = localStorage.getItem('CHINESE_TUTOR_VOCAB');
    if (savedVocab) {
      const list = JSON.parse(savedVocab);
      setVocabularyList(list);
      setAppState('generated');
    }

    // Tạo hiệu ứng tuyết rơi nền
    createSnowflakes();
  }, []);

  // Tạo hiệu ứng tuyết rơi bằng CSS/JS
  const createSnowflakes = () => {
    const container = document.getElementById('snow-container');
    if (!container) return;
    
    container.innerHTML = '';
    const numberOfSnowflakes = 40;

    for (let i = 0; i < numberOfSnowflakes; i++) {
      const snowflake = document.createElement('div');
      snowflake.className = 'snowflake';
      snowflake.style.left = `${Math.random() * 100}vw`;
      snowflake.style.width = `${Math.random() * 6 + 2}px`;
      snowflake.style.height = snowflake.style.width;
      snowflake.style.animationDuration = `${Math.random() * 10 + 5}s`;
      snowflake.style.animationDelay = `${Math.random() * 5}s`;
      container.appendChild(snowflake);
    }
  };

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    saveApiKey(apiKey);
    setShowKeyInput(false);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    if (!apiKey) {
      alert('Huynh phải điền Gemini API Key trước thì Tuyết Nhi mới lập giáo án được nhé!');
      setShowKeyInput(true);
      return;
    }

    setAppState('loading');
    setVocabularyList([]);
    setSelectedWord(null);

    try {
      const data = await generateVocabulary(topic, apiKey);
      setVocabularyList(data);
      localStorage.setItem('CHINESE_TUTOR_VOCAB', JSON.stringify(data));
      setAppState('generated');
      setActiveTab('vocabulary');
    } catch (err) {
      console.error(err);
      alert(`Đã xảy ra lỗi khi tạo giáo án: ${err.message}`);
      setAppState('api-error');
    }
  };

  const handleWordSelect = (wordObj) => {
    setSelectedWord(wordObj);
    setActiveTab('practice');
    setAppState('practice-idle-with-word');
  };

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN'; // Tiếng Trung đại lục chuẩn
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', minHeight: '100vh', position: 'relative' }}>
      {/* Container Tuyết Rơi */}
      <div id="snow-container" className="snow-container"></div>

      {/* Header Thanh Tuyết Tutor */}
      <header className="glass-panel" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        flexWrap: 'wrap',
        gap: '12px',
        zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '28px' }}>❄️</span>
          <div>
            <h1 style={{ margin: 0, fontSize: '22px', letterSpacing: '-0.5px', background: 'linear-gradient(135deg, var(--accent-dark), var(--accent-primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Thanh Tuyết AI Tutor (清雪)
            </h1>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
              Gia sư tiếng Trung kiêu kỳ - Đồng hành cá nhân hóa cùng Huynh
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Chọn Model AI */}
          <select 
            value={modelName} 
            onChange={(e) => {
              const newModel = e.target.value;
              setModelName(newModel);
              saveModel(newModel);
            }}
            className="input-frost"
            style={{ fontSize: '13px', padding: '6px 10px', height: '36px', cursor: 'pointer', borderRadius: '12px' }}
            title="Chọn mô hình AI"
          >
            {SUPPORTED_GEMINI_MODELS.map(m => (
              <option key={m} value={m}>{m} {m === DEFAULT_GEMINI_MODEL ? '(Mặc định)' : ''}</option>
            ))}
          </select>

          {/* Nút bật/tắt phồn thể */}
          <button 
            className="btn-frost-secondary" 
            onClick={() => setShowTraditional(!showTraditional)}
            style={{ fontSize: '13px', padding: '8px 12px' }}
          >
            <Globe size={14} /> {showTraditional ? 'Hiển thị Giản thể' : 'Hiển thị Phồn thể'}
          </button>

          {/* Cấu hình API Key */}
          <button 
            className="btn-frost-secondary" 
            onClick={() => setShowKeyInput(!showKeyInput)}
            style={{ fontSize: '13px', padding: '8px 12px' }}
          >
            <Key size={14} /> {apiKey ? 'Đã Cấu Hình API Key' : 'Nhập API Key'}
          </button>
        </div>
      </header>

      {/* Input API Key ẩn/hiện */}
      {showKeyInput && (
        <div className="glass-panel" style={{ zIndex: 10 }}>
          <form onSubmit={handleSaveApiKey} style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ flexGrow: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>Gemini API Key của huynh:</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type={showApiKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Nhập AIzaSy..."
                  className="input-frost"
                  style={{ width: '100%', paddingRight: '40px' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px'
                  }}
                  title={showApiKey ? 'Ẩn API Key' : 'Hiện API Key'}
                >
                  {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn-frost" style={{ marginTop: '20px' }}>
              Lưu Key
            </button>
          </form>
          <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: 'var(--text-secondary)' }}>
            * API Key được lưu an toàn tại LocalStorage của trình duyệt của huynh.
          </p>
        </div>
      )}

      {/* Nội dung chính: Chia 3 cột */}
      <main style={{
        display: 'grid',
        gridTemplateColumns: '260px 1fr 300px',
        gap: '20px',
        alignItems: 'start',
        zIndex: 10,
        width: '100%'
      }}>
        {/* Cột trái: Mascot Thanh Tuyết */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <ThanhTuyetMascot appState={appState} currentWord={selectedWord?.word} />
        </aside>

        {/* Cột giữa: Khung tương tác học tập */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Form tạo giáo án từ vựng */}
          <div className="glass-panel">
            <form onSubmit={handleGenerate} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{ flexGrow: 1 }}>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Huynh muốn học chủ đề gì hôm nay? (ví dụ: Ăn uống, Mua sắm, HSK 3...)"
                  className="input-frost"
                  style={{ width: '100%' }}
                  disabled={appState === 'loading'}
                  required
                />
              </div>
              <button type="submit" className="btn-frost" disabled={appState === 'loading'}>
                {appState === 'loading' ? 'Đang Lập Giáo Án...' : 'Tạo Giáo Án Học'} <Sparkles size={16} style={{ marginLeft: '4px' }} />
              </button>
            </form>
          </div>

          {/* Tabs Navigation */}
          <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1px', overflowX: 'auto' }}>
            <button 
              className={`tab-btn ${activeTab === 'vocabulary' ? 'active' : ''}`}
              onClick={() => setActiveTab('vocabulary')}
            >
              <BookOpen size={16} /> Từ Vựng Hôm Nay
            </button>
            <button 
              className={`tab-btn ${activeTab === 'radical' ? 'active' : ''}`}
              onClick={() => setActiveTab('radical')}
            >
              <Sparkles size={16} /> Học Bộ Thủ
            </button>
            <button 
              className={`tab-btn ${activeTab === 'practice' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('practice');
                if (!selectedWord) {
                  setAppState('practice-idle-no-word');
                } else {
                  setAppState('practice-idle-with-word');
                }
              }}
            >
              <Award size={16} /> Luyện Đặt Câu
            </button>
            <button 
              className={`tab-btn ${activeTab === 'stroke' ? 'active' : ''}`}
              onClick={() => setActiveTab('stroke')}
            >
              <PenTool size={16} /> Tập Viết Chữ
            </button>
            <button 
              className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveTab('chat')}
            >
              <MessageSquare size={16} /> Đối Thoại AI
            </button>
            <button 
              className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
              onClick={() => setActiveTab('quiz')}
            >
              <HelpCircle size={16} /> Trắc Nghiệm
            </button>
          </div>

          {/* Tab Contents */}
          <div className="tab-content" style={{ minHeight: '400px' }}>
            {activeTab === 'vocabulary' && (
              <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0 }}>Danh Sách Từ Vựng</h3>
                  {vocabularyList.length > 0 && (
                    <span style={{ fontSize: '13px', background: 'rgba(2, 132, 199, 0.1)', color: 'var(--accent-dark)', padding: '4px 10px', borderRadius: '12px', fontWeight: 600 }}>
                      Tổng số: {vocabularyList.length} từ Hán
                    </span>
                  )}
                </div>

                {vocabularyList.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '40px 20px', opacity: 0.7 }}>
                    <p style={{ fontSize: '15px' }}>Chưa có giáo án từ vựng nào được thiết lập.</p>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      Huynh hãy gõ một chủ đề yêu thích ở khung phía trên và nhấn "Tạo Giáo Án Học" để Tuyết Nhi soạn bài nhé!
                    </p>
                  </div>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table className="vocab-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                      <thead>
                        <tr style={{ borderBottom: '2px solid var(--glass-border)' }}>
                          <th style={{ padding: '12px' }}>Chữ Hán</th>
                          <th style={{ padding: '12px' }}>Pinyin</th>
                          <th style={{ padding: '12px' }}>Nghĩa</th>
                          <th style={{ padding: '12px' }}>Cấp độ</th>
                          <th style={{ padding: '12px' }}>Ví dụ minh họa</th>
                          <th style={{ padding: '12px', textAlign: 'center' }}>Hành động</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vocabularyList.map((item, idx) => (
                          <tr key={idx} style={{ borderBottom: '1px solid var(--glass-border)' }} className="vocab-row">
                            {/* Chữ Hán */}
                            <td style={{ padding: '12px', fontFamily: 'var(--font-hanzi)', fontSize: '22px', fontWeight: 600, color: 'var(--accent-dark)' }}>
                              {showTraditional ? item.traditional : item.word}
                            </td>
                            {/* Pinyin */}
                            <td style={{ padding: '12px', color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 500 }}>
                              {item.pinyin}
                            </td>
                            {/* Nghĩa */}
                            <td style={{ padding: '12px', fontSize: '14.5px', fontWeight: 500 }}>
                              {item.meaning}
                            </td>
                            {/* Cấp độ */}
                            <td style={{ padding: '12px' }}>
                              <span style={{
                                fontSize: '11px',
                                fontWeight: 700,
                                background: 'rgba(56, 189, 248, 0.15)',
                                color: 'var(--accent-dark)',
                                padding: '3px 8px',
                                borderRadius: '8px'
                              }}>
                                {item.hskLevel || 'HSK'}
                              </span>
                            </td>
                            {/* Ví dụ */}
                            <td style={{ padding: '12px', fontSize: '13.5px' }}>
                              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{item.example}</div>
                              <div style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '12px' }}>{item.examplePinyin}</div>
                              <div style={{ color: 'var(--text-secondary)', fontSize: '12.5px' }}>{item.exampleMeaning}</div>
                            </td>
                            {/* Hành động */}
                            <td style={{ padding: '12px' }}>
                              <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                                <button className="btn-frost-secondary" onClick={() => handleSpeak(item.word)} style={{ padding: '6px' }} title="Phát âm">
                                  <Volume2 size={14} />
                                </button>
                                <button className="btn-frost" onClick={() => handleWordSelect(item)} style={{ fontSize: '12px', padding: '6px 10px' }}>
                                  Đặt câu
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'radical' && (
              <RadicalPanel apiKey={apiKey} />
            )}


            {activeTab === 'practice' && (
              <PracticePanel 
                apiKey={apiKey} 
                selectedWord={selectedWord} 
                onCheckResult={(newState) => setAppState(newState)} 
              />
            )}

            {activeTab === 'stroke' && (
              <StrokePanel selectedWord={selectedWord} />
            )}

            {activeTab === 'chat' && (
              <ChatPanel 
                apiKey={apiKey} 
                chatHistory={chatHistory} 
                setChatHistory={setChatHistory} 
              />
            )}

            {activeTab === 'quiz' && (
              <QuizGame vocabularyList={vocabularyList} />
            )}
          </div>
        </section>

        {/* Cột phải: Các công cụ bổ trợ học tập */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Pomodoro Timer */}
          <PomodoroTimer />

          {/* Lịch học tập */}
          <StudyCalendar vocabularyCount={vocabularyList.length} />
        </aside>
      </main>

      {/* Global CSS cho App */}
      <style dangerouslySetInnerHTML={{__html: `
        .tab-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 8px 16px;
          font-size: 14.5px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          border-radius: 10px 10px 0 0;
          transition: all 0.2s;
        }
        
        .tab-btn:hover {
          color: var(--accent-primary);
          background: rgba(30, 41, 59, 0.06);
        }
        
        .tab-btn.active {
          color: var(--accent-dark);
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-bottom: 1px solid transparent;
          font-weight: 600;
          box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.02);
        }

        .vocab-row:hover {
          background: rgba(30, 41, 59, 0.04);
        }

        @media (max-width: 1024px) {
          main {
            grid-template-columns: 1fr !important;
          }
        }
      `}} />
    </div>
  );
}
