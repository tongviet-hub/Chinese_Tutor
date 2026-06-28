import React, { useMemo } from 'react';
import avatarMascot from '../assets/avatar_mascot (2).jpg';

export default function ThanhTuyetMascot({ appState, currentWord }) {
  // Lấy các câu đối thoại dựa trên appState
  const bubbleText = useMemo(() => {
    switch (appState) {
      case 'idle':
        return [
          "Huynh đến rồi sao? Tuyết Nhi đã chuẩn bị xong bài học hôm nay rồi. Mau nhập chủ đề huynh muốn học vào đi nào.",
          "Luyện tập mỗi ngày là chìa khóa của sự tiến bộ. Hôm nay huynh muốn học chủ đề gì? Nói cho Tuyết Nhi nghe nào.",
          "Huynh mới tới sao? Tuyết Nhi chờ huynh nãy giờ đấy. Hãy nhập chủ đề huynh muốn học hôm nay nhé, Tuyết Nhi sẽ lập giáo án ngay."
        ][Math.floor(Math.random() * 3)];

      case 'loading':
        return [
          "Huynh cứ thong thả nghỉ ngơi nhé. Tuyết Nhi đang chọn lọc những từ vựng chất lượng nhất cho bài học hôm nay đây.",
          "Đang lập giáo án học tập cho huynh... Hệ thống cần một chút thời gian, huynh kiên nhẫn đợi Tuyết Nhi nhé."
        ][Math.floor(Math.random() * 2)];

      case 'generated':
        return [
          "Xong rồi đây. Từ vựng tiếng Trung hôm nay của huynh đây. Hãy học thật chăm chỉ, đừng để Tuyết Nhi thất vọng đấy nhé.",
          "Giáo án học tập của huynh đã sẵn sàng rồi. Huynh xem kỹ danh sách từ vựng rồi chuyển sang luyện đặt câu nhé."
        ][Math.floor(Math.random() * 2)];

      case 'practice-idle-no-word':
        return [
          "Huynh hãy chọn một từ vựng bên bảng từ vựng để chúng ta bắt đầu luyện tập đặt câu nhé.",
          "Chọn một từ huynh thích đi nào. Để Tuyết Nhi xem hôm nay năng lực của huynh tiến bộ đến đâu rồi."
        ][Math.floor(Math.random() * 2)];

      case 'practice-idle-with-word':
        return [
          `Huynh đặt một câu hoàn chỉnh với từ "${currentWord || '...'}" cho Tuyết Nhi xem nào. Nhớ viết cẩn thận nhé.`,
          `Từ "${currentWord || '...'}" này rất thú vị đấy. Huynh thử đặt câu đi, để Tuyết Nhi xem huynh có nhớ bài học cũ không.`
        ][Math.floor(Math.random() * 2)];

      case 'practice-checking':
        return [
          "Huynh cứ uống ngụm nước ấm rồi đợi chút nhé. Tuyết Nhi đang xem xét câu viết của huynh cặn kẽ đây.",
          "Tuyết Nhi đang kiểm tra câu viết cho huynh... Hãy kiên nhẫn một chút nha."
        ][Math.floor(Math.random() * 2)];

      case 'practice-success':
        return [
          "Huynh viết rất tốt, không có một lỗi nhỏ nào. Sự tiến bộ của huynh khiến Tuyết Nhi thực sự rất tự hào đó.",
          "Đúng hoàn hảo rồi! Huynh học nhanh hơn Tuyết Nhi nghĩ nhiều đấy. Cứ giữ vững phong độ này nhé.",
          "Câu này viết rất tự nhiên và mượt mà. Tuyết Nhi... thực sự rất vui vì có một học trò thông minh như huynh."
        ][Math.floor(Math.random() * 3)];

      case 'practice-warning':
        return [
          "Câu này gần đúng rồi huynh ơi. Chỉ cần sửa lại một chút ngữ pháp này là câu sẽ tự nhiên hơn rất nhiều. Xem Tuyết Nhi hướng dẫn ở dưới nhé.",
          "Khá tốt rồi, nhưng có một vài lỗi nhỏ cần lưu ý. Huynh đọc kỹ phần chỉnh sửa của Tuyết Nhi để rút kinh nghiệm nhé."
        ][Math.floor(Math.random() * 2)];

      case 'practice-error':
        return [
          "Hình như có một chút nhầm lẫn ở đây rồi huynh ơi. Đừng nản lòng nhé, để Tuyết Nhi chỉ ra lỗi sai và giúp huynh sửa lại cho đúng nào.",
          "Chưa đúng rồi huynh ạ. Thất bại là mẹ thành công mà, đọc kỹ phần giải thích của Tuyết Nhi rồi làm lại nha."
        ][Math.floor(Math.random() * 2)];

      case 'api-error':
        return "Hình như kết nối mạng hoặc API Key gặp vấn đề rồi huynh ạ. Huynh kiểm tra lại giúp Tuyết Nhi nhé, hệ thống hỏng thế này Tuyết Nhi không dạy huynh được.";

      default:
        return "Tuyết Nhi đang ở đây đồng hành cùng huynh học tập.";
    }
  }, [appState, currentWord]);

  // Helper lấy màu chấm trạng thái
  const getStatusColor = (state) => {
    switch (state) {
      case 'practice-success':
        return '#10b981';
      case 'practice-error':
        return '#ef4444';
      case 'practice-warning':
        return '#f59e0b';
      case 'loading':
      case 'practice-checking':
        return '#38bdf8';
      case 'api-error':
        return '#cbd5e1';
      default:
        return '#10b981';
    }
  };

  // Helper lấy text trạng thái hiển thị
  const getStatusText = (state) => {
    switch (state) {
      case 'idle':
        return 'Online';
      case 'loading':
        return 'Đang lập giáo án...';
      case 'generated':
        return 'Bài học sẵn sàng';
      case 'practice-idle-no-word':
        return 'Đang chờ huynh chọn từ';
      case 'practice-idle-with-word':
        return 'Đang chờ huynh viết câu';
      case 'practice-checking':
        return 'Đang chấm bài...';
      case 'practice-success':
        return 'Tuyết Nhi tự hào';
      case 'practice-warning':
        return 'Cần cải thiện chút';
      case 'practice-error':
        return 'Tuyết Nhi hướng dẫn';
      case 'api-error':
        return 'Mất kết nối API';
      default:
        return 'Online';
    }
  };

  return (
    <div className="mascot-container glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
      
      {/* 1. Tiêu đề Mascot Card */}
      <div style={{ textAlign: 'center', marginBottom: '4px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--accent-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', margin: 0 }}>
          Thanh Tuyết ❄️
        </h2>
        <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '1px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
          AI Chinese Tutor
        </span>
      </div>

      {/* 2. Avatar của Thanh Tuyết di chuyển lên xuống */}
      <div className="mascot-avatar" style={{ 
        position: 'relative', 
        width: '140px', 
        height: '140px',
        animation: 'float 4s ease-in-out infinite'
      }}>
        {/* Vòng viền phát sáng */}
        <div style={{
          position: 'absolute',
          inset: '-4px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent-light), var(--accent-primary), #000000)',
          opacity: 0.8,
          zIndex: 0,
          boxShadow: '0 0 16px rgba(30, 41, 59, 0.25)'
        }} />
        
        <img
          src={avatarMascot}
          alt="Mascot"
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '3px solid #ffffff',
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.1)',
            zIndex: 1
          }}
        />

        {/* Chấm trạng thái tròn ở góc dưới bên phải avatar */}
        <span 
          style={{
            position: 'absolute',
            bottom: '4px',
            right: '4px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            border: '3px solid #ffffff',
            backgroundColor: getStatusColor(appState),
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            zIndex: 2,
            transition: 'background-color 0.3s ease'
          }} 
          title={getStatusText(appState)}
        />
      </div>

      {/* 3. Bong bóng hội thoại ở dưới (Mũi tên hướng lên trên) */}
      <div className="speech-bubble" style={{
        position: 'relative',
        background: 'var(--glass-bg-inner-light)',
        border: '1px solid var(--glass-border)',
        padding: '16px',
        borderRadius: '16px',
        fontSize: '14.5px',
        lineHeight: '1.5',
        color: 'var(--text-primary)',
        width: '100%',
        boxShadow: '0 4px 15px rgba(2, 132, 199, 0.04)',
        marginTop: '8px'
      }}>
        {/* Mũi tên hướng lên trên (Border bên ngoài) */}
        <div style={{
          position: 'absolute',
          top: '-10px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '0',
          height: '0',
          borderLeft: '10px solid transparent',
          borderRight: '10px solid transparent',
          borderBottom: '10px solid var(--glass-border)'
        }} />
        {/* Mũi tên hướng lên trên (Màu nền khớp với bubble) */}
        <div style={{
          position: 'absolute',
          top: '-8px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '0',
          height: '0',
          borderLeft: '9px solid transparent',
          borderRight: '9px solid transparent',
          borderBottom: '9px solid var(--glass-bg-inner-light)'
        }} />

        <div style={{ textAlign: 'center', width: '100%' }}>
          <span style={{ fontStyle: 'italic', fontWeight: 500 }}>{bubbleText}</span>
        </div>
      </div>

    </div>
  );
}
