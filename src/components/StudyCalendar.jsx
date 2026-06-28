import React, { useState, useEffect } from 'react';
import { Calendar, Flame, ChevronLeft, ChevronRight, Lock, Check } from 'lucide-react';

const VIETNAMESE_MONTHS = [
  'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
  'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
];

const MILESTONES = [
  { days: 3, title: 'Hán Ngữ Sơ Học', icon: '🥉', desc: 'Vừa nhập môn học chữ Hán.' },
  { days: 7, title: 'Hán Ngữ Nhập Môn', icon: '🥈', desc: 'Đã quen thuộc với các nét vẽ cơ bản.' },
  { days: 30, title: 'Hán Ngữ Tự Tại', icon: '🥇', desc: 'Một tháng kiên trì tích lũy từ vựng.' },
  { days: 90, title: 'Hán Ngữ Tinh Thông', icon: '🏮', desc: 'Đèn lồng trí tuệ khai thông học vấn.' },
  { days: 180, title: 'Hán Ngữ Uyên Bác', icon: '📜', desc: 'Khai mở những cuộn thư tịch cổ sâu sắc.' },
  { days: 365, title: 'Hán Ngữ Đại Sư', icon: '🐉', desc: 'Đạt tầm vóc tinh anh như rồng thần.' },
  { days: 600, title: 'Hán Ngữ Tông Sư', icon: '☯️', desc: 'Cảnh giới cao nhất, am tường Đạo lý ngôn ngữ.' }
];

export default function StudyCalendar({ vocabularyCount }) {
  const [streak, setStreak] = useState(0);
  const [activeDates, setActiveDates] = useState([]);
  
  // State quản lý lịch tháng hiển thị
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  // Hàm lấy ngày định dạng YYYY-MM-DD ổn định độc lập với múi giờ
  const getLocalDateString = (dateObj = new Date()) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    const todayVal = new Date();
    // Đọc lịch sử học từ LocalStorage
    const storedStreak = localStorage.getItem('CHINESE_TUTOR_STREAK') || '0';
    const storedLastDate = localStorage.getItem('CHINESE_TUTOR_LAST_DATE') || '';
    const storedDates = localStorage.getItem('CHINESE_TUTOR_ACTIVE_DATES');
    
    let datesList = storedDates ? JSON.parse(storedDates) : [];
    let currentStreak = parseInt(storedStreak, 10);
    let lastDateStr = storedLastDate;

    // Nếu hôm nay có tạo từ vựng mới
    if (vocabularyCount > 0) {
      const todayStr = getLocalDateString(todayVal);
      
      // 1. Thêm ngày vào danh sách nếu chưa tồn tại
      if (!datesList.includes(todayStr)) {
        datesList.push(todayStr);
        localStorage.setItem('CHINESE_TUTOR_ACTIVE_DATES', JSON.stringify(datesList));
      }

      // 2. Tính toán streak liên tục
      if (lastDateStr !== todayStr) {
        let newStreak = 1;
        if (lastDateStr) {
          const lastDateObj = new Date(lastDateStr);
          
          // Tạo bản sao các mốc ngày không giờ để so sánh hiệu quả hiệu số ngày
          const d1 = new Date(todayVal.getFullYear(), todayVal.getMonth(), todayVal.getDate());
          const d2 = new Date(lastDateObj.getFullYear(), lastDateObj.getMonth(), lastDateObj.getDate());
          
          const diffTime = Math.abs(d1 - d2);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays <= 1) {
            newStreak = currentStreak + 1;
          }
        }
        currentStreak = newStreak;
        lastDateStr = todayStr;
        localStorage.setItem('CHINESE_TUTOR_STREAK', String(newStreak));
        localStorage.setItem('CHINESE_TUTOR_LAST_DATE', todayStr);
      }
    } else {
      // Kiểm tra nếu chuỗi học tập (streak) đã bị đứt quãng (quá 1 ngày chưa học)
      if (lastDateStr) {
        const lastDateObj = new Date(lastDateStr);
        const d1 = new Date(todayVal.getFullYear(), todayVal.getMonth(), todayVal.getDate());
        const d2 = new Date(lastDateObj.getFullYear(), lastDateObj.getMonth(), lastDateObj.getDate());
        
        const diffTime = Math.abs(d1 - d2);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays > 1) {
          currentStreak = 0;
          localStorage.setItem('CHINESE_TUTOR_STREAK', '0');
        }
      }
    }

    setStreak(currentStreak);
    setActiveDates(datesList);
  }, [vocabularyCount]);

  // Bộ điều khiển lịch tháng
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  // Tính số ngày và ô trống trong tháng
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // 0: CN, 1: T2,...
  // Ánh xạ sang lịch bắt đầu từ Thứ Hai: T2 -> 0, ..., CN -> 6
  const emptyCellsCount = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const renderCells = () => {
    const cells = [];
    
    // Thêm các ô trống trước ngày mùng 1
    for (let i = 0; i < emptyCellsCount; i++) {
      cells.push(<div key={`empty-${i}`} className="calendar-cell empty" style={{ width: '100%', aspectRatio: '1', visibility: 'hidden' }} />);
    }

    // Thêm các ô ngày thực tế
    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      const isActive = activeDates.includes(dateStr);
      const isToday = currentYear === today.getFullYear() && currentMonth === today.getMonth() && dayNum === today.getDate();

      cells.push(
        <div 
          key={dayNum} 
          className={`calendar-cell ${isActive ? 'active' : ''} ${isToday ? 'today' : ''}`}
          style={{
            width: '100%',
            aspectRatio: '1',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'default',
            position: 'relative',
            background: isActive 
              ? 'linear-gradient(135deg, var(--accent-light), var(--accent-primary))' 
              : isToday 
                ? 'rgba(2, 132, 199, 0.15)' 
                : 'var(--glass-bg-inner)',
            border: isActive 
              ? 'none' 
              : isToday 
                ? '1.5px solid var(--accent-primary)' 
                : '1px solid var(--glass-border)',
            color: isActive ? '#ffffff' : 'var(--text-primary)',
            boxShadow: isActive ? '0 2px 6px var(--accent-glow)' : 'none'
          }}
          title={isActive ? `Đã học ngày ${dayNum}/${currentMonth + 1}` : `${dayNum}/${currentMonth + 1}`}
        >
          {dayNum}
          {isToday && !isActive && (
            <span style={{ position: 'absolute', bottom: '2px', width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)' }} />
          )}
        </div>
      );
    }

    return cells;
  };

  return (
    <div className="study-calendar glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      
      {/* Tiêu đề Lịch */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={18} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontSize: '15px', fontWeight: 600 }}>Nhật Ký Học Tập</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(239, 68, 68, 0.1)', padding: '2px 10px', borderRadius: '12px', color: '#ef4444', fontSize: '12px', fontWeight: 700 }}>
          <Flame size={14} fill="#ef4444" />
          <span>{streak} Ngày</span>
        </div>
      </div>

      {/* Navigator chuyển đổi tháng */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2px' }}>
        <button 
          onClick={handlePrevMonth}
          className="btn-frost-secondary"
          style={{ padding: '6px', borderRadius: '8px' }}
          title="Tháng trước"
        >
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--accent-dark)' }}>
          {VIETNAMESE_MONTHS[currentMonth]} / {currentYear}
        </span>
        <button 
          onClick={handleNextMonth}
          className="btn-frost-secondary"
          style={{ padding: '6px', borderRadius: '8px' }}
          title="Tháng sau"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Bố cục Lịch Lưới */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {/* Tiêu đề thứ */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', textAlign: 'center' }}>
          {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d, i) => (
            <span key={i} style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{d}</span>
          ))}
        </div>
        {/* Ô ngày */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
          {renderCells()}
        </div>
      </div>

      {/* Mốc Streak Hán Ngữ lên tới 600 ngày */}
      <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Mốc Thành Tựu Hán Ngữ:
        </span>
        
        {/* Danh sách thành tựu dạng cuộn */}
        <div className="achievements-scroll-list" style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          maxHeight: '220px',
          overflowY: 'auto',
          paddingRight: '4px'
        }}>
          {MILESTONES.map((item, idx) => {
            const isUnlocked = streak >= item.days;
            return (
              <div 
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: isUnlocked ? 'rgba(16, 185, 129, 0.04)' : 'var(--glass-bg-inner)',
                  border: isUnlocked ? '1.5px solid rgba(16, 185, 129, 0.25)' : '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  padding: '8px 12px',
                  transition: 'all 0.3s ease',
                  opacity: isUnlocked ? 1 : 0.65
                }}
              >
                {/* Icon mốc */}
                <span style={{ fontSize: '20px', flexShrink: 0 }}>{item.icon}</span>

                {/* Nội dung mốc */}
                <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: isUnlocked ? '#065f46' : 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.title}
                    </span>
                    <span style={{ fontSize: '11px', background: isUnlocked ? 'rgba(16, 185, 129, 0.15)' : 'rgba(0,0,0,0.05)', color: isUnlocked ? '#047857' : 'var(--text-secondary)', padding: '1px 5px', borderRadius: '6px', fontWeight: 600, flexShrink: 0 }}>
                      {item.days} ngày
                    </span>
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.desc}
                  </span>
                </div>

                {/* Trạng thái khóa/mở */}
                <div style={{ flexShrink: 0 }}>
                  {isUnlocked ? (
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#10b981', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#ffffff' }}>
                      <Check size={11} style={{ margin: 'auto' }} />
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
                      <Lock size={12} style={{ color: 'var(--text-secondary)', opacity: 0.7 }} />
                      <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {streak}/{item.days}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
