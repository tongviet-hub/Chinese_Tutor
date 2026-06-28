import React, { useState } from 'react';
import { BookOpen, Sparkles, Send, Play, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { checkSentence } from '../services/gemini';

export default function PracticePanel({ apiKey, selectedWord, onCheckResult }) {
  const [sentence, setSentence] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN'; // Tiếng Trung chuẩn đại lục
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Trình duyệt của huynh không hỗ trợ phát âm (TTS) rồi!');
    }
  };

  const handleCheck = async (e) => {
    e.preventDefault();
    if (!sentence.trim() || checking) return;

    if (!apiKey) {
      alert('Huynh hãy nhập Gemini API Key ở thanh cấu hình phía trên trước nhé!');
      return;
    }

    setChecking(true);
    onCheckResult('practice-checking'); // Cập nhật state Mascot sang Đang chấm bài

    try {
      const response = await checkSentence(selectedWord.word, sentence, apiKey);
      setResult(response);
      
      // Báo trạng thái kết quả (success, warning, error) về App.jsx để thay đổi mascot
      if (response.status === 'success') {
        onCheckResult('practice-success');
      } else if (response.status === 'warning') {
        onCheckResult('practice-warning');
      } else {
        onCheckResult('practice-error');
      }
    } catch (err) {
      console.error(err);
      alert(`Có lỗi xảy ra: ${err.message}`);
      onCheckResult('api-error');
    } finally {
      setChecking(false);
    }
  };

  if (!selectedWord) {
    return (
      <div className="practice-panel glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '300px', opacity: 0.8, textAlign: 'center' }}>
        <BookOpen size={48} style={{ color: 'var(--accent-primary)', marginBottom: '12px' }} />
        <h3>Luyện Tập Đặt Câu</h3>
        <p style={{ maxWidth: '320px', fontSize: '14px', marginTop: '4px' }}>
          Hãy chọn một từ vựng bên bảng từ vựng để bắt đầu thử sức đặt câu cho Tuyết Nhi sửa lỗi nhé, huynh.
        </p>
      </div>
    );
  }

  return (
    <div className="practice-panel glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
        <BookOpen className="text-accent" style={{ color: 'var(--accent-primary)' }} />
        <div>
          <h3 style={{ margin: 0, fontSize: '18px' }}>Thử Sức Đặt Câu</h3>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>Đặt câu chứa từ khóa để nhận đánh giá từ Tuyết Nhi</p>
        </div>
      </div>

      {/* Thông tin từ khóa */}
      <div className="practice-keyword-wrapper" style={{
        background: 'var(--glass-bg-inner)',
        padding: '12px 16px',
        borderRadius: '12px',
        border: '1px solid var(--glass-border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <span style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)' }}>Từ khóa yêu cầu:</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '4px', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-hanzi)', fontSize: '24px', fontWeight: 600, color: 'var(--accent-dark)' }}>{selectedWord.word}</span>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>({selectedWord.pinyin})</span>
            <span style={{ fontSize: '14px', fontWeight: 500 }}>- {selectedWord.meaning}</span>
          </div>
        </div>
        <button className="btn-frost-secondary" onClick={() => handleSpeak(selectedWord.word)} style={{ padding: '8px' }}>
          <Play size={16} />
        </button>
      </div>

      {/* Form nhập câu */}
      <form onSubmit={handleCheck} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <textarea
          value={sentence}
          onChange={(e) => setSentence(e.target.value)}
          placeholder="Hãy gõ câu tiếng Trung của huynh vào đây..."
          className="input-frost"
          style={{ width: '100%', minHeight: '80px', resize: 'vertical' }}
          disabled={checking}
        />
        <div className="practice-actions-container" style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
          {sentence.trim() && (
            <button type="button" className="btn-frost-secondary" onClick={() => handleSpeak(sentence)}>
              <Play size={16} /> Nghe thử câu của huynh
            </button>
          )}
          <button type="submit" className="btn-frost" disabled={checking || !sentence.trim()}>
            {checking ? 'Đang chấm bài...' : 'Gửi Tuyết Nhi Chấm Điểm'} <Send size={16} style={{ marginLeft: '4px' }} />
          </button>
        </div>
      </form>

      {/* Kết quả chấm điểm */}
      {result && (
        <div style={{
          marginTop: '10px',
          padding: '16px',
          borderRadius: '16px',
          border: '1px solid',
          background: result.status === 'success' ? 'rgba(16, 185, 129, 0.08)' : result.status === 'warning' ? 'rgba(245, 158, 11, 0.08)' : 'rgba(239, 68, 68, 0.08)',
          borderColor: result.status === 'success' ? 'rgba(16, 185, 129, 0.3)' : result.status === 'warning' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(239, 68, 68, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          {/* Header kết quả */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '15px' }}>
            {result.status === 'success' && (
              <>
                <CheckCircle2 size={18} style={{ color: '#10b981' }} />
                <span style={{ color: '#10b981' }}>Đúng hoàn hảo! Tuyết Nhi hài lòng!</span>
              </>
            )}
            {result.status === 'warning' && (
              <>
                <AlertTriangle size={18} style={{ color: '#f59e0b' }} />
                <span style={{ color: '#f59e0b' }}>Tạm ổn, nhưng cần cải thiện!</span>
              </>
            )}
            {result.status === 'error' && (
              <>
                <XCircle size={18} style={{ color: '#ef4444' }} />
                <span style={{ color: '#ef4444' }}>Sai rồi huynh ơi! Hãy ghi nhớ nhé!</span>
              </>
            )}
          </div>

          <div style={{ fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '14.5px', background: 'var(--glass-bg-inner)', padding: '10px 14px', borderRadius: '8px' }}>
            {result.feedback}
          </div>

          {/* Câu sửa lại nếu có */}
          {result.correction && (
            <div style={{
              background: 'var(--glass-bg-inner-light)',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid var(--glass-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Tuyết Nhi khuyên viết:</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '2px' }}>
                  <span style={{ fontFamily: 'var(--font-hanzi)', fontSize: '20px', fontWeight: 600, color: 'var(--accent-dark)' }}>{result.correction}</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>({result.correctionPinyin})</span>
                </div>
              </div>
              <button className="btn-frost-secondary" onClick={() => handleSpeak(result.correction)} style={{ padding: '8px' }}>
                <Play size={14} />
              </button>
            </div>
          )}

          {/* Giải thích chi tiết */}
          <div>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 500 }}>Giải thích chi tiết:</span>
            <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>{result.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
