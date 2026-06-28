import React, { useMemo } from 'react';
import { Sparkles, MessageCircle, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import avatarMascot from '../assets/avatar_mascot (2).jpg';

export default function ThanhTuyetMascot({ appState, currentWord }) {
  // Lấy các câu đối thoại dựa trên appState
  const bubbleText = useMemo(() => {
    switch (appState) {
      case 'idle':
        return [
          "Huynh lại đến muộn. Tuyết Nhi không thích người thất tín, nhưng nể tình huynh có lòng cầu tiến, Tuyết Nhi đã chuẩn bị xong bài học hôm nay. Mau nhập chủ đề vào đi.",
          "Học tiếng Trung cần sự tích lũy điềm đạm mỗi ngày. Hôm nay huynh muốn học chủ đề gì? Nói thẳng thắn cho Tuyết Nhi biết.",
          "Huynh mới đến sao? Làm Tuyết Nhi phải đợi. Thôi được rồi, nhập chủ đề huynh muốn học vào đi, Tuyết Nhi sẽ lập giáo án."
        ][Math.floor(Math.random() * 3)];

      case 'loading':
        return [
          "Hãy ngồi yên đó và kiên nhẫn. Tuyết Nhi đang chọn lọc những từ vựng giá trị nhất cho huynh. Chớ có nóng vội.",
          "Tuyết Nhi đang truyền tải dữ liệu bài học. Hệ thống cần thời gian, huynh hãy giữ sự điềm đạm của mình và chờ đợi."
        ][Math.floor(Math.random() * 2)];

      case 'generated':
        return [
          "Đã xong. Từ vựng tiếng Trung hôm nay của huynh đây. Hãy học cho nghiêm chỉnh, đừng để Tuyết Nhi phải thất vọng về huynh.",
          "Giáo án đã được thiết lập rõ ràng. Huynh xem kỹ danh sách từ vựng rồi chuyển sang phần đặt câu đi."
        ][Math.floor(Math.random() * 2)];

      case 'practice-idle-no-word':
        return [
          "Chọn một từ đi huynh. Học mà chỉ nhìn thôi thì không bao giờ tiến bộ được đâu. Tuyết Nhi đang đợi quyết định của huynh.",
          "Đừng ngập ngừng nữa. Hãy chọn một từ huynh muốn đặt câu để Tuyết Nhi xem qua năng lực của huynh đến đâu."
        ][Math.floor(Math.random() * 2)];

      case 'practice-idle-with-word':
        return [
          `Đặt một câu hoàn chỉnh với từ "${currentWord || '...'}" xem nào. Nhớ viết cẩn thận, Tuyết Nhi sẽ đánh giá cực kỳ thẳng thắn đấy.`,
          `Từ "${currentWord || '...'}" này không khó, nhưng đòi hỏi sự tinh tế. Huynh đặt câu đi, để xem huynh có nhớ những gì Tuyết Nhi từng chỉ dạy không.`
        ][Math.floor(Math.random() * 2)];

      case 'practice-checking':
        return [
          "Huynh cứ yên lặng chờ đợi. Tuyết Nhi đang xem xét câu của huynh một cách tỉ mỉ. Chớ có làm phiền.",
          "Tuyết Nhi đang kiểm tra tính chính xác của câu. Hãy kiên nhẫn một chút."
        ][Math.floor(Math.random() * 2)];

      case 'practice-success':
        return [
          "Hừm... viết rất tốt, không có một lỗi sai nào. Coi như huynh không phụ công Tuyết Nhi chỉ dạy. Cơ mà... đừng có đắc ý quá đấy nhé.",
          "Đúng hoàn toàn. Huynh tiến bộ nhanh hơn Tuyết Nhi nghĩ đấy. Nhưng nhớ giữ vững phong độ này, chớ có lười biếng.",
          "Câu này viết rất tự nhiên. Tuyết Nhi... thật sự hài lòng về huynh."
        ][Math.floor(Math.random() * 3)];

      case 'practice-warning':
        return [
          "Câu này Tuyết Nhi đánh giá là tạm được. Nhưng thẳng thắn mà nói thì vẫn chưa tự nhiên lắm. Xem Tuyết Nhi sửa mẫu ở dưới mà rút kinh nghiệm.",
          "Gần đúng rồi. Chỉ cần sửa lại một chút ngữ pháp này là câu sẽ thanh thoát hơn. Huynh đọc kỹ nhé."
        ][Math.floor(Math.random() * 2)];

      case 'practice-error':
        return [
          "Huynh viết cái gì thế này? Lỗi ngữ pháp cơ bản như vậy mà huynh cũng phạm phải sao? Thật là... Hãy xem Tuyết Nhi sửa lại dưới đây và ghi nhớ kỹ vào.",
          "Sai rồi. Nhưng không sao, thẳng thắn nhận sai và sửa chữa mới là quân tử. Đọc kỹ phần giải thích của Tuyết Nhi đi."
        ][Math.floor(Math.random() * 2)];

      case 'api-error':
        return "Kết nối mạng hoặc API Key có vấn đề rồi huynh. Hãy tự kiểm tra lại đi, hệ thống hỏng hóc thế này làm Tuyết Nhi không thể dạy huynh được.";

      default:
        return "Tuyết Nhi đang ở đây đồng hành cùng huynh học tập.";
    }
  }, [appState, currentWord]);

  // Xác định biểu cảm của Mascot dựa trên appState
  // Các lớp SVG tương ứng với cảm xúc của Thanh Tuyết
  const expression = useMemo(() => {
    switch (appState) {
      case 'loading':
      case 'practice-checking':
        return 'thinking'; // Suy nghĩ (mắt nhắm nhẹ, tập trung)
      case 'practice-success':
        return 'blushing'; // Đỏ mặt ngại ngùng (má hồng rực, mắt cười)
      case 'practice-error':
        return 'stern';    // Lạnh lùng, nghiêm nghị (mắt sắc lạnh, hơi cau mày)
      case 'practice-warning':
        return 'puzzled';  // Suy tư (một bên mày nhướn lên, miệng hơi chu)
      case 'api-error':
        return 'sad';      // Lo lắng/buồn (mắt rơm rớm, miệng bĩu)
      case 'generated':
      case 'practice-idle-with-word':
        return 'smug';     // Kiêu kỳ mỉm cười nhẹ
      default:
        return 'idle';     // Điềm đạm, nhìn thẳng
    }
  }, [appState]);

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
        return 'Tuyết Nhi hài lòng';
      case 'practice-warning':
        return 'Cần sửa một chút';
      case 'practice-error':
        return 'Tuyết Nhi phê bình';
      case 'api-error':
        return 'Mất kết nối API';
      default:
        return 'Online';
    }
  };

  return (
    <div className="mascot-container glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px', padding: '24px 20px' }}>
      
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
          <span style={{ fontStyle: 'italic', fontWeight: 500 }}>"{bubbleText}"</span>
        </div>
      </div>

    </div>
  );
}
