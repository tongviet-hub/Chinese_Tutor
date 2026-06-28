import React, { useState, useEffect } from 'react';
import { Calendar, Flame, Award } from 'lucide-react';

export default function StudyCalendar({ vocabularyCount }) {
  const [streak, setStreak] = useState(0);
  const [lastStudyDate, setLastStudyDate] = useState('');
  const [weeklyProgress, setWeeklyProgress] = useState([
    { day: 'T2', active: false },
    { day: 'T3', active: false },
    { day: 'T4', active: false },
    { day: 'T5', active: false },
    { day: 'T6', active: false },
    { day: 'T7', active: false },
    { day: 'CN', active: false },
  ]);

  // Hàm phụ trợ lấy ngày định dạng YYYY-MM-DD ổn định độc lập với Locale của hệ thống
  const getLocalDateString = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    // Đọc streak từ LocalStorage
    const storedStreak = localStorage.getItem('CHINESE_TUTOR_STREAK') || '0';
    const storedLastDate = localStorage.getItem('CHINESE_TUTOR_LAST_DATE') || '';
    setStreak(parseInt(storedStreak, 10));
    setLastStudyDate(storedLastDate);

    // Cập nhật biểu đồ tuần
    const today = new Date();
    const currentDayOfWeek = today.getDay(); // 0: CN, 1: T2, ..., 6: T7
    
    // Ánh xạ thứ trong tuần sang mảng 0-6 (T2 -> CN)
    // T2: 1 -> idx 0, ..., T7: 6 -> idx 5, CN: 0 -> idx 6
    const dayIndex = currentDayOfWeek === 0 ? 6 : currentDayOfWeek - 1;

    // Đọc lịch sử tuần
    const storedWeekly = localStorage.getItem('CHINESE_TUTOR_WEEKLY_PROGRESS');
    let weeklyData = storedWeekly ? JSON.parse(storedWeekly) : [false, false, false, false, false, false, false];

    // Nếu là tuần mới, reset tuần cũ (lấy ISO week number hoặc đơn giản lưu ngày đầu tuần)
    const storedWeekNumber = localStorage.getItem('CHINESE_TUTOR_WEEK_NUM');
    const currentWeekNumber = getWeekNumber(today);
    
    if (storedWeekNumber !== String(currentWeekNumber)) {
      weeklyData = [false, false, false, false, false, false, false];
      localStorage.setItem('CHINESE_TUTOR_WEEK_NUM', String(currentWeekNumber));
    }

    // Nếu hôm nay có học (vocabularyCount > 0), đánh dấu active
    if (vocabularyCount > 0) {
      weeklyData[dayIndex] = true;
      localStorage.setItem('CHINESE_TUTOR_WEEKLY_PROGRESS', JSON.stringify(weeklyData));

      // Tính toán streak
      const todayStr = getLocalDateString();
      if (storedLastDate !== todayStr) {
        let newStreak = 1;
        if (storedLastDate) {
          const lastDate = new Date(storedLastDate);
          const diffTime = Math.abs(today - lastDate);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          
          if (diffDays <= 1) {
            newStreak = parseInt(storedStreak, 10) + 1;
          }
        }
        setStreak(newStreak);
        setLastStudyDate(todayStr);
        localStorage.setItem('CHINESE_TUTOR_STREAK', String(newStreak));
        localStorage.setItem('CHINESE_TUTOR_LAST_DATE', todayStr);
      }
    }

    // Cập nhật state hiển thị
    setWeeklyProgress(prev => prev.map((item, idx) => ({
      ...item,
      active: weeklyData[idx]
    })));

  }, [vocabularyCount]);

  // Hàm tính số tuần trong năm
  const getWeekNumber = (d) => {
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    var weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return weekNo;
  };

  return (
    <div className="study-calendar glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={18} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontSize: '15px', fontWeight: 600 }}>Nhật Ký Học Tập</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(239, 68, 68, 0.1)', padding: '2px 8px', borderRadius: '12px', color: '#ef4444', fontSize: '12px', fontWeight: 600 }}>
          <Flame size={14} fill="#ef4444" />
          <span>{streak} Ngày</span>
        </div>
      </div>

      {/* Lịch tuần */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '4px', margin: '4px 0' }}>
        {weeklyProgress.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{item.day}</span>
            <div style={{
              width: '26px',
              height: '26px',
              borderRadius: '6px',
              background: item.active 
                ? 'linear-gradient(135deg, var(--accent-light), var(--accent-primary))' 
                : 'var(--glass-bg-inner)',
              border: item.active ? 'none' : '1px solid var(--glass-border)',
              boxShadow: item.active ? '0 2px 8px var(--accent-glow)' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: item.active ? '#ffffff' : 'var(--text-secondary)',
              fontSize: '11px',
              fontWeight: 600
            }}>
              {item.active ? '✓' : ''}
            </div>
          </div>
        ))}
      </div>

      {/* Huy chương / Achievements */}
      <div style={{
        marginTop: '4px',
        background: 'var(--glass-bg-inner)',
        padding: '8px 12px',
        borderRadius: '10px',
        border: '1px solid var(--glass-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '12px'
      }}>
        <Award size={16} style={{ color: '#eab308', flexShrink: 0 }} />
        <span>
          {streak >= 7 
            ? 'Huynh đã đạt danh hiệu "Học Giả Băng Sơn"!' 
            : streak >= 3 
              ? 'Tuyệt vời! Huynh đang duy trì chuỗi học tập rất tốt!'
              : 'Hãy duy trì học từ vựng mỗi ngày để nhận huy chương nhé huynh.'}
        </span>
      </div>
    </div>
  );
}
