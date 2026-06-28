import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Coffee, BookOpen } from 'lucide-react';

export default function PomodoroTimer() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('work'); // work (25p) hoặc break (5p)
  const timerRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (seconds === 0) {
          if (minutes === 0) {
            // Khi hết giờ
            handleTimerComplete();
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        }
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, minutes, seconds]);

  const handleTimerComplete = () => {
    setIsActive(false);
    clearInterval(timerRef.current);

    // Phát âm thanh báo hoặc rung nhẹ (Mô phỏng Beep bằng Web Audio API)
    playBeepSound();

    if (mode === 'work') {
      alert('Tuyết Nhi nhắc nhở: Huynh đã hoàn thành phiên tập trung! Hãy nghỉ ngơi 5 phút nhé!');
      setMode('break');
      setMinutes(5);
      setSeconds(0);
    } else {
      alert('Tuyết Nhi nhắc nhở: Thời gian nghỉ ngơi đã hết! Hãy tập trung học tiếp thôi nào!');
      setMode('work');
      setMinutes(25);
      setSeconds(0);
    }
  };

  const playBeepSound = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // A4 note
      gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5); // Beep trong 0.5 giây
    } catch (e) {
      console.warn('AudioContext không khởi tạo được trước khi tương tác của người dùng.', e);
    }
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    clearInterval(timerRef.current);
    if (mode === 'work') {
      setMinutes(25);
    } else {
      setMinutes(5);
    }
    setSeconds(0);
  };

  const switchMode = (newMode) => {
    setIsActive(false);
    clearInterval(timerRef.current);
    setMode(newMode);
    setMinutes(newMode === 'work' ? 25 : 5);
    setSeconds(0);
  };

  return (
    <div className="pomodoro-timer glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: '16px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>
        <Timer size={18} style={{ color: 'var(--accent-primary)' }} />
        <span style={{ fontSize: '15px', fontWeight: 600 }}>Cực Hạn Tập Trung</span>
      </div>

      {/* Chế độ chọn Work / Break */}
      <div style={{ display: 'flex', gap: '6px', background: 'var(--glass-bg-inner)', padding: '4px', borderRadius: '10px' }}>
        <button 
          onClick={() => switchMode('work')}
          style={{
            padding: '4px 12px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '12px',
            fontWeight: 500,
            cursor: 'pointer',
            background: mode === 'work' ? '#ffffff' : 'transparent',
            boxShadow: mode === 'work' ? '0 2px 6px rgba(56, 189, 248, 0.15)' : 'none',
            color: mode === 'work' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <BookOpen size={12} /> Học Tập (25p)
        </button>
        <button 
          onClick={() => switchMode('break')}
          style={{
            padding: '4px 12px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '12px',
            fontWeight: 500,
            cursor: 'pointer',
            background: mode === 'break' ? '#ffffff' : 'transparent',
            boxShadow: mode === 'break' ? '0 2px 6px rgba(56, 189, 248, 0.15)' : 'none',
            color: mode === 'break' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <Coffee size={12} /> Nghỉ Ngơi (5p)
        </button>
      </div>

      {/* Bộ đếm giờ số */}
      <div style={{
        fontSize: '42px',
        fontWeight: 700,
        fontFamily: 'monospace',
        letterSpacing: '2px',
        color: mode === 'work' ? 'var(--accent-dark)' : '#10b981',
        margin: '8px 0',
        textShadow: '0 0 10px var(--accent-glow)'
      }}>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>

      {/* Bộ điều khiển */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button className="btn-frost" onClick={toggleTimer} style={{ padding: '8px 16px', borderRadius: '10px' }}>
          {isActive ? <Pause size={14} /> : <Play size={14} />}
          <span style={{ fontSize: '13px', marginLeft: '4px' }}>{isActive ? 'Tạm Dừng' : 'Bắt Đầu'}</span>
        </button>
        <button className="btn-frost-secondary" onClick={resetTimer} style={{ padding: '8px' }}>
          <RotateCcw size={14} />
        </button>
      </div>
    </div>
  );
}
