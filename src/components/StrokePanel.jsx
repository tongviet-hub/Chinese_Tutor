import React, { useState, useEffect, useRef } from 'react';
import { PenTool, Play, RefreshCw, HelpCircle } from 'lucide-react';
import HanziWriter from 'hanzi-writer';

export default function StrokePanel({ selectedWord }) {
  const [character, setCharacter] = useState('');
  const [writer, setWriter] = useState(null);
  const writerContainerRef = useRef(null);

  // Nếu người dùng chọn từ vựng mới, tự động điền chữ Hán đầu tiên vào ô viết
  useEffect(() => {
    if (selectedWord && selectedWord.word) {
      // Chỉ lấy ký tự đầu tiên của từ vựng để vẽ nét viết (vì hanzi-writer vẽ từng chữ một)
      setCharacter(selectedWord.word.charAt(0));
    }
  }, [selectedWord]);

  // Khởi tạo hoặc cập nhật HanziWriter khi character thay đổi
  useEffect(() => {
    if (!character || !writerContainerRef.current) return;

    // Xóa nội dung cũ trong container
    writerContainerRef.current.innerHTML = '';

    // Khởi tạo HanziWriter mới
    const activeWriter = HanziWriter.create(writerContainerRef.current, character, {
      width: 160,
      height: 160,
      padding: 10,
      strokeColor: '#0284c7', // Xanh dương đậm
      outlineColor: '#e2e8f0', // Xám nhạt
      radicalColor: '#ef4444', // Màu đỏ cho bộ thủ (nếu có)
      showOutline: true,
      delayBetweenStrokes: 300,
    });

    setWriter(activeWriter);

    // Tự động chạy hoạt ảnh vẽ khi load
    activeWriter.animateCharacter();

    return () => {
      // Dọn dẹp nếu cần
    };
  }, [character]);

  const handleAnimate = () => {
    if (writer) {
      writer.animateCharacter();
    }
  };

  const handleQuiz = () => {
    if (writer) {
      writer.quiz();
    }
  };

  const handleReset = () => {
    if (writer) {
      writer.cancelQuiz();
      writer.showCharacter();
      writer.animateCharacter();
    }
  };

  return (
    <div className="stroke-panel glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
        <PenTool className="text-accent" style={{ color: 'var(--accent-primary)' }} />
        <div>
          <h3 style={{ margin: 0, fontSize: '18px' }}>Tập Viết Chữ Hán</h3>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>Xem thứ tự nét viết (Stroke Order) của chữ Hán</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Form nhập ký tự */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flexGrow: 1 }}>
          <label style={{ fontSize: '13px', fontWeight: 500 }}>Nhập chữ Hán muốn xem nét:</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              maxLength={1}
              value={character}
              onChange={(e) => setCharacter(e.target.value.trim())}
              placeholder="Ví dụ: 学"
              className="input-frost"
              style={{ width: '80px', textAlign: 'center', fontSize: '18px', fontWeight: 600 }}
            />
            <button 
              className="btn-frost-secondary"
              onClick={() => selectedWord && setCharacter(selectedWord.word.charAt(0))}
              disabled={!selectedWord}
              style={{ fontSize: '13px' }}
            >
              Lấy chữ từ từ vựng
            </button>
          </div>
        </div>

        {/* Khung chứa canvas vẽ chữ Hán (Tianzige style) */}
        <div style={{
          position: 'relative',
          background: '#ffffff',
          border: '2px solid #bae6fd',
          borderRadius: '16px',
          padding: '12px',
          width: '188px',
          height: '188px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: 'inset 0 0 10px rgba(56, 189, 248, 0.1)',
        }}>
          {/* Ô lưới nền Tianzige (hình chữ thập và hai đường chéo mờ) */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            border: '1px dashed rgba(2, 132, 199, 0.15)',
            borderRadius: '14px'
          }}>
            {/* Đường ngang */}
            <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: '1px', borderTop: '1px dashed rgba(2, 132, 199, 0.15)' }}></div>
            {/* Đường dọc */}
            <div style={{ position: 'absolute', left: '50%', top: 0, width: '1px', height: '100%', borderLeft: '1px dashed rgba(2, 132, 199, 0.15)' }}></div>
          </div>

          {character ? (
            <div ref={writerContainerRef} style={{ zIndex: 1 }}></div>
          ) : (
            <div style={{ color: 'var(--text-secondary)', fontSize: '13px', textAlign: 'center', zIndex: 1 }}>
              Chưa có chữ Hán nào được chọn
            </div>
          )}
        </div>
      </div>

      {/* Bộ điều khiển nét vẽ */}
      {character && (
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '10px' }}>
          <button className="btn-frost" onClick={handleAnimate} style={{ fontSize: '13px', padding: '8px 14px' }}>
            <Play size={14} /> Hoạt Ảnh
          </button>
          <button className="btn-frost-secondary" onClick={handleQuiz} style={{ fontSize: '13px', padding: '8px 14px' }}>
            <PenTool size={14} /> Tự Viết Thử
          </button>
          <button className="btn-frost-secondary" onClick={handleReset} style={{ fontSize: '13px', padding: '8px 14px' }}>
            <RefreshCw size={14} /> Vẽ Lại
          </button>
        </div>
      )}

      {/* Hướng dẫn tập viết */}
      <div style={{
        marginTop: 'auto',
        background: 'var(--glass-bg-inner)',
        padding: '10px 14px',
        borderRadius: '12px',
        border: '1px solid var(--glass-border)',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '8px'
      }}>
        <HelpCircle size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} />
        <p style={{ fontSize: '12px', margin: 0 }}>
          <strong>Mẹo học tập:</strong> Nhấp vào <strong>"Tự Viết Thử"</strong>, sau đó dùng chuột hoặc ngón tay (nếu dùng màn hình cảm ứng) vẽ đè lên các nét chữ mờ. Tuyết Nhi sẽ chấm nét vẽ của huynh xem đã đúng hướng chưa đó!
        </p>
      </div>
    </div>
  );
}
