import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { chatWithTutor } from '../services/gemini';
import avatarChat from '../assets/tải xuống.webp';

export default function ChatPanel({ apiKey, chatHistory, setChatHistory }) {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  useEffect(() => {
    if (chatHistory.length === 0) {
      setChatHistory([
        {
          id: 'intro',
          sender: 'tutor',
          text: "Tuyết Nhi chào huynh. Hôm nay huynh muốn hỏi Tuyết Nhi điều gì, hay chỉ đơn giản là muốn trò chuyện cùng Tuyết Nhi thôi? Tuyết Nhi luôn sẵn sàng lắng nghe huynh đây. ❄️",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [chatHistory.length, setChatHistory]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    if (!apiKey) {
      alert('Huynh hãy nhập Gemini API Key ở thanh cấu hình phía trên trước nhé!');
      return;
    }

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      // Gọi service API
      const responseText = await chatWithTutor(inputText, chatHistory, apiKey);
      
      const tutorMessage = {
        id: Date.now() + 1,
        sender: 'tutor',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatHistory(prev => [...prev, tutorMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'system',
        text: `Có lỗi xảy ra rồi huynh ơi: ${err.message}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-panel glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '520px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
        <img
          src={avatarChat}
          alt="Tuyet Nhi"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid rgba(56, 189, 248, 0.35)',
            boxShadow: '0 4px 14px rgba(2, 132, 199, 0.16)',
            flexShrink: 0
          }}
        />
        <div>
          <h3 style={{ margin: 0, fontSize: '18px' }}>Đối Thoại Với Tuyết Nhi</h3>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>Trò chuyện, đặt câu hỏi hoặc trêu ghẹo Tuyết Nhi bằng tiếng Việt/Trung</p>
        </div>
      </div>

      {/* Danh sách tin nhắn */}
      <div className="chat-messages" style={{
        flexGrow: 1,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        paddingRight: '6px',
        marginBottom: '16px'
      }}>
        {chatHistory.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            opacity: 0.6,
            textAlign: 'center',
            padding: '24px'
          }}>
            <Sparkles size={32} style={{ color: 'var(--accent-primary)', marginBottom: '8px' }} />
            <p style={{ fontSize: '14px' }}>Chưa có cuộc trò chuyện nào.<br/>Hãy gửi lời chào "Chào Tuyết Nhi" để bắt đầu nhé!</p>
          </div>
        ) : (
          chatHistory.map((msg) => {
            const isUser = msg.sender === 'user';
            const isSystem = msg.sender === 'system';

            if (isSystem) {
              return (
                <div key={msg.id} style={{
                  alignSelf: 'center',
                  background: 'rgba(239, 68, 68, 0.1)',
                  color: '#ef4444',
                  fontSize: '13px',
                  padding: '8px 16px',
                  borderRadius: '12px',
                  maxWidth: '90%',
                  border: '1px solid rgba(239, 68, 68, 0.2)'
                }}>
                  {msg.text}
                </div>
              );
            }

            return (
              <div key={msg.id} style={{
                alignSelf: isUser ? 'flex-end' : 'flex-start',
                display: 'flex',
                maxWidth: '80%'
              }}>

                {/* Bong bóng tin nhắn */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: isUser ? 'flex-end' : 'flex-start' }}>
                  <div style={{
                    background: isUser 
                      ? 'linear-gradient(135deg, var(--accent-light), var(--accent-primary))' 
                      : 'var(--glass-bg-inner-light)',
                    color: isUser ? '#ffffff' : 'var(--text-primary)',
                    padding: '10px 14px',
                    borderRadius: isUser ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
                    border: isUser ? 'none' : '1px solid var(--glass-border)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                    fontSize: '15px',
                    whiteSpace: 'pre-line'
                  }}>
                    {msg.text}
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })
        )}
        {loading && (
          <div style={{ alignSelf: 'flex-start', display: 'flex', maxWidth: '80%' }}>
            <div style={{
              background: 'var(--glass-bg-inner-light)',
              padding: '10px 16px',
              borderRadius: '4px 16px 16px 16px',
              border: '1px solid var(--glass-border)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <span className="dot" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', display: 'inline-block', animation: 'bounce 1.4s infinite ease-in-out both' }}></span>
              <span className="dot" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', display: 'inline-block', animation: 'bounce 1.4s infinite ease-in-out both 0.2s' }}></span>
              <span className="dot" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', display: 'inline-block', animation: 'bounce 1.4s infinite ease-in-out both 0.4s' }}></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Form nhập chat */}
      <form onSubmit={handleSend} style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Viết tin nhắn nói chuyện với Tuyết Nhi..."
          className="input-frost"
          style={{ flexGrow: 1 }}
          disabled={loading}
        />
        <button type="submit" className="btn-frost" disabled={loading || !inputText.trim()} style={{ padding: '0 16px' }}>
          <Send size={18} />
        </button>
      </form>

      {/* CSS Animation local cho dot bounce */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1.0); }
        }
      `}} />
    </div>
  );
}
