import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, HelpCircle, Play, PenTool, RefreshCw, Sparkles, Copy, Check } from 'lucide-react';
import HanziWriter from 'hanzi-writer';
import { explainRadical } from '../services/gemini';

const COMMON_RADICALS = [
  {
    radical: '亻',
    original: '人',
    pinyin: 'rén',
    vietnamese: 'Nhân (Người)',
    meaning: 'Liên quan đến con người, tính cách hoặc hành vi của con người.',
    examples: [
      { word: '你', pinyin: 'nǐ', meaning: 'Bạn, anh, chị' },
      { word: '他', pinyin: 'tā', meaning: 'Anh ấy, ông ấy' },
      { word: '们', pinyin: 'men', meaning: 'Chúng tôi, các bạn (chỉ số nhiều)' }
    ]
  },
  {
    radical: '氵',
    original: '水',
    pinyin: 'shuǐ',
    vietnamese: 'Thủy (Nước)',
    meaning: 'Liên quan đến nước, sông ngòi, ao hồ, chất lỏng.',
    examples: [
      { word: '河', pinyin: 'hé', meaning: 'Sông' },
      { word: '海', pinyin: 'hǎi', meaning: 'Biển' },
      { word: '洗', pinyin: 'xǐ', meaning: 'Rửa, giặt' }
    ]
  },
  {
    radical: '辶',
    original: '辵',
    pinyin: 'chuò',
    vietnamese: 'Sước (Chợt đi chợt dừng)',
    meaning: 'Liên quan đến đường sá, bước đi, di chuyển hoặc khoảng cách.',
    examples: [
      { word: '这', pinyin: 'zhè', meaning: 'Đây, này' },
      { word: '进', pinyin: 'jìn', meaning: 'Vào, tiến lên' },
      { word: '送', pinyin: 'sòng', meaning: 'Tặng, tiễn đưa' }
    ]
  },
  {
    radical: '口',
    original: '口',
    pinyin: 'kǒu',
    vietnamese: 'Khẩu (Miệng)',
    meaning: 'Liên quan đến ăn uống, nói năng, âm thanh phát ra hoặc nhân khẩu.',
    examples: [
      { word: '吃', pinyin: 'chī', meaning: 'Ăn' },
      { word: '喝', pinyin: 'hē', meaning: 'Uống' },
      { word: '叫', pinyin: 'jiào', meaning: 'Gọi, tên là' }
    ]
  },
  {
    radical: '女',
    original: '女',
    pinyin: 'nǚ',
    vietnamese: 'Nữ (Phụ nữ)',
    meaning: 'Liên quan đến phụ nữ, con gái, họ hàng hoặc tính cách dịu dàng.',
    examples: [
      { word: '妈', pinyin: 'mā', meaning: 'Mẹ' },
      { word: '姐', pinyin: 'jiě', meaning: 'Chị gái' },
      { word: '好', pinyin: 'hǎo', meaning: 'Tốt, đẹp, xong' }
    ]
  },
  {
    radical: '忄',
    original: '心',
    pinyin: 'xīn',
    vietnamese: 'Tâm (Tim, lòng dạ)',
    meaning: 'Liên quan đến tâm lý, tình cảm, cảm xúc hoặc suy nghĩ.',
    examples: [
      { word: '忙', pinyin: 'máng', meaning: 'Bận rộn' },
      { word: '快', pinyin: 'kuài', meaning: 'Nhanh chóng, vui vẻ' },
      { word: '情', pinyin: 'qíng', meaning: 'Tình cảm, tình hình' }
    ]
  },
  {
    radical: '木',
    original: '木',
    pinyin: 'mù',
    vietnamese: 'Mộc (Cây cối, gỗ)',
    meaning: 'Liên quan đến thực vật, cây cối, gỗ hoặc đồ đạc chế tác từ gỗ.',
    examples: [
      { word: '林', pinyin: 'lín', meaning: 'Rừng thưa' },
      { word: '森', pinyin: 'sēn', meaning: 'Rừng rậm' },
      { word: '桌', pinyin: 'zhuō', meaning: 'Cái bàn' }
    ]
  },
  {
    radical: '饣',
    original: '食',
    pinyin: 'shí',
    vietnamese: 'Thực (Ăn uống)',
    meaning: 'Liên quan đến thức ăn, ẩm thực hoặc hoạt động ăn uống.',
    examples: [
      { word: '饭', pinyin: 'fàn', meaning: 'Cơm, bữa ăn' },
      { word: '饱', pinyin: 'bǎo', meaning: 'No bụng' },
      { word: '饺', pinyin: 'jiǎo', meaning: 'Bánh sủi cảo' }
    ]
  },
  {
    radical: '讠',
    original: '言',
    pinyin: 'yán',
    vietnamese: 'Ngôn (Lời nói)',
    meaning: 'Liên quan đến ngôn ngữ, lời nói, trao đổi hoặc ghi chép.',
    examples: [
      { word: '说', pinyin: 'shuō', meaning: 'Nói' },
      { word: '话', pinyin: 'huà', meaning: 'Lời nói, tiếng' },
      { word: '语', pinyin: 'yǔ', meaning: 'Ngôn ngữ, tiếng' }
    ]
  },
  {
    radical: '钅',
    original: '金',
    pinyin: 'jīn',
    vietnamese: 'Kim (Kim loại, vàng)',
    meaning: 'Liên quan đến khoáng sản, kim loại, tiền bạc hoặc đồ kim khí.',
    examples: [
      { word: '钱', pinyin: 'qián', meaning: 'Tiền bạc' },
      { word: '铁', pinyin: 'tiě', meaning: 'Sắt' },
      { word: '银', pinyin: 'yín', meaning: 'Bạc' }
    ]
  },
  {
    radical: '日',
    original: '日',
    pinyin: 'rì',
    vietnamese: 'Nhật (Mặt trời)',
    meaning: 'Liên quan đến mặt trời, ngày giờ, thời gian hoặc sự chiếu sáng.',
    examples: [
      { word: '明', pinyin: 'míng', meaning: 'Sáng sủa, ngày mai' },
      { word: '时', pinyin: 'shí', meaning: 'Thời gian, giờ giấc' },
      { word: '晴', pinyin: 'qíng', meaning: 'Trời nắng, tạnh ráo' }
    ]
  },
  {
    radical: '月',
    original: '月',
    pinyin: 'yuè',
    vietnamese: 'Nguyệt (Mặt trăng / Thịt)',
    meaning: 'Liên quan đến mặt trăng, tháng, hoặc các bộ phận cơ thể con người.',
    examples: [
      { word: '期', pinyin: 'qī', meaning: 'Kỳ hạn, tuần' },
      { word: '朋', pinyin: 'péng', meaning: 'Bạn bè' },
      { word: '脸', pinyin: 'liǎn', meaning: 'Khuôn mặt' }
    ]
  },
  {
    radical: '火',
    original: '火',
    pinyin: 'huǒ',
    vietnamese: 'Hỏa (Lửa)',
    meaning: 'Liên quan đến lửa, nhiệt độ, sưởi ấm hoặc nấu nướng.',
    examples: [
      { word: '热', pinyin: 'rè', meaning: 'Nóng bức' },
      { word: '烧', pinyin: 'shāo', meaning: 'Thiêu, đốt, nấu ăn' },
      { word: '灯', pinyin: 'dēng', meaning: 'Cái đèn' }
    ]
  },
  {
    radical: '土',
    original: '土',
    pinyin: 'tǔ',
    vietnamese: 'Thổ (Đất)',
    meaning: 'Liên quan đến đất đai, bùn cát, công trình xây dựng.',
    examples: [
      { word: '地', pinyin: 'dì', meaning: 'Đất đai, địa phương' },
      { word: '坏', pinyin: 'huài', meaning: 'Hỏng hóc, xấu xa' },
      { word: '城', pinyin: 'chéng', meaning: 'Thành phố, thành trì' }
    ]
  },
  {
    radical: '艹',
    original: '艸',
    pinyin: 'cǎo',
    vietnamese: 'Thảo (Cỏ)',
    meaning: 'Liên quan đến cỏ cây, hoa lá, các loài thảo mộc hoặc trà thuốc.',
    examples: [
      { word: '花', pinyin: 'huā', meaning: 'Hoa, chi tiêu' },
      { word: '草', pinyin: 'cǎo', meaning: 'Cỏ' },
      { word: '茶', pinyin: 'chá', meaning: 'Trà, chè' }
    ]
  },
  {
    radical: '竹',
    original: '竹',
    pinyin: 'zhú',
    vietnamese: 'Trúc (Tre)',
    meaning: 'Liên quan đến tre trúc, hoặc đồ dùng làm bằng tre như bút, sọt, chiếu.',
    examples: [
      { word: '笔', pinyin: 'bǐ', meaning: 'Cái bút' },
      { word: '等', pinyin: 'děng', meaning: 'Chờ đợi, thứ bậc' },
      { word: '答', pinyin: 'dá', meaning: 'Trả lời, đáp ứng' }
    ]
  },
  {
    radical: '宀',
    original: '宀',
    pinyin: 'mián',
    vietnamese: 'Miên (Mái nhà)',
    meaning: 'Liên quan đến nhà cửa, nơi cư trú hoặc che chở bí mật.',
    examples: [
      { word: '家', pinyin: 'jiā', meaning: 'Nhà, gia đình' },
      { word: '室', pinyin: 'shì', meaning: 'Căn phòng, phòng học' },
      { word: '安', pinyin: 'ān', meaning: 'An tâm, an toàn' }
    ]
  },
  {
    radical: '纟',
    original: '糸',
    pinyin: 'sī',
    vietnamese: 'Mịch (Tơ lụa)',
    meaning: 'Liên quan đến tơ tằm, vải sợi, dây thừng hoặc may vá quần áo.',
    examples: [
      { word: '红', pinyin: 'hóng', meaning: 'Màu đỏ' },
      { word: '绿', pinyin: 'lǜ', meaning: 'Màu xanh lá' },
      { word: '绍', pinyin: 'shào', meaning: 'Giới thiệu' }
    ]
  },
  {
    radical: '扌',
    original: '手',
    pinyin: 'shǒu',
    vietnamese: 'Thủ (Tay)',
    meaning: 'Liên quan đến hành động hoặc cử động dùng sức của bàn tay.',
    examples: [
      { word: '打', pinyin: 'dǎ', meaning: 'Đánh, chơi thể thao, gọi điện' },
      { word: '找', pinyin: 'zhǎo', meaning: 'Tìm kiếm' },
      { word: '拿', pinyin: 'ná', meaning: 'Cầm, lấy' }
    ]
  },
  {
    radical: '足',
    original: '足',
    pinyin: 'zú',
    vietnamese: 'Túc (Chân)',
    meaning: 'Liên quan đến bàn chân, các hành động chạy nhảy, di chuyển dưới đất.',
    examples: [
      { word: '跑', pinyin: 'pǎo', meaning: 'Chạy bộ' },
      { word: '路', pinyin: 'lù', meaning: 'Con đường' },
      { word: '跳', pinyin: 'tiào', meaning: 'Nhảy' }
    ]
  },
  {
    radical: '目',
    original: '目',
    pinyin: 'mù',
    vietnamese: 'Mục (Mắt)',
    meaning: 'Liên quan đến mắt, hành động nhìn ngó, quan sát, tròng mắt.',
    examples: [
      { word: '看', pinyin: 'kàn', meaning: 'Nhìn, xem' },
      { word: '眼', pinyin: 'yǎn', meaning: 'Mắt' },
      { word: '睛', pinyin: 'jīng', meaning: 'Tròng mắt' }
    ]
  },
  {
    radical: '耳',
    original: '耳',
    pinyin: 'ěr',
    vietnamese: 'Nhĩ (Tai)',
    meaning: 'Liên quan đến tai, việc nghe ngóng hoặc âm thanh.',
    examples: [
      { word: '听', pinyin: 'tīng', meaning: 'Nghe' },
      { word: '聪', pinyin: 'cōng', meaning: 'Thông minh (tai tinh tường)' },
      { word: '联', pinyin: 'lián', meaning: 'Liên hệ, liên kết' }
    ]
  },
  {
    radical: '贝',
    original: '貝',
    pinyin: 'bèi',
    vietnamese: 'Bối (Sò / Tiền của)',
    meaning: 'Thời cổ dùng vỏ sò làm tiền, nên liên quan đến giá trị, mua bán, tiền của.',
    examples: [
      { word: '贵', pinyin: 'guì', meaning: 'Đắt đỏ, quý giá' },
      { word: '买', pinyin: 'mǎi', meaning: 'Mua' },
      { word: '货', pinyin: 'huò', meaning: 'Hàng hóa' }
    ]
  },
  {
    radical: '犭',
    original: '犬',
    pinyin: 'quǎn',
    vietnamese: 'Khuyển (Chó / Loài thú)',
    meaning: 'Liên quan đến loài động vật có lông, dã thú hoặc động vật bốn chân.',
    examples: [
      { word: '狗', pinyin: 'gǒu', meaning: 'Con chó' },
      { word: '猫', pinyin: 'māo', meaning: 'Con mèo' },
      { word: '猪', pinyin: 'zhū', meaning: 'Con heo (lợn)' }
    ]
  },
  {
    radical: '虫',
    original: '虫',
    pinyin: 'chóng',
    vietnamese: 'Trùng (Sâu bọ)',
    meaning: 'Liên quan đến côn trùng, động vật nhỏ, động vật bò sát.',
    examples: [
      { word: '虾', pinyin: 'xiā', meaning: 'Con tôm' },
      { word: '蛋', pinyin: 'dàn', meaning: 'Quả trứng' },
      { word: '蜜', pinyin: 'mì', meaning: 'Mật ong' }
    ]
  },
  {
    radical: '门',
    original: '門',
    pinyin: 'mén',
    vietnamese: 'Môn (Cổng)',
    meaning: 'Liên quan đến cửa ra vào, đóng mở cổng ngõ, khu vực bao quanh.',
    examples: [
      { word: '问', pinyin: 'wèn', meaning: 'Hỏi' },
      { word: '间', pinyin: 'jiān', meaning: 'Căn phòng, khoảng giữa' },
      { word: '闭', pinyin: 'bì', meaning: 'Đóng, nhắm' }
    ]
  },
  {
    radical: '力',
    original: '力',
    pinyin: 'lì',
    vietnamese: 'Lực (Sức lực)',
    meaning: 'Liên quan đến sức lực cơ bắp, thể chất, hành động lao động.',
    examples: [
      { word: '办', pinyin: 'bàn', meaning: 'Làm, xử lý' },
      { word: '助', pinyin: 'zhù', meaning: 'Giúp đỡ, viện trợ' },
      { word: '动', pinyin: 'dòng', meaning: 'Chuyển động, cử động' }
    ]
  },
  {
    radical: '田',
    original: '田',
    pinyin: 'tián',
    vietnamese: 'Điền (Ruộng)',
    meaning: 'Liên quan đến đất đai nông nghiệp, đồng ruộng, biên giới.',
    examples: [
      { word: '男', pinyin: 'nán', meaning: 'Nam giới (lực lượng làm ruộng)' },
      { word: '界', pinyin: 'jiè', meaning: 'Ranh giới, thế giới' },
      { word: '留', pinyin: 'liú', meaning: 'Ở lại, giữ lại' }
    ]
  },
  {
    radical: '衣',
    original: '衣',
    pinyin: 'yī',
    vietnamese: 'Y (Quần áo)',
    meaning: 'Liên quan đến trang phục, vải vóc, chăn nệm che đậy cơ thể.',
    examples: [
      { word: '衫', pinyin: 'shān', meaning: 'Áo sơ mi' },
      { word: '裤', pinyin: 'kù', meaning: 'Cái quần' },
      { word: '被', pinyin: 'bèi', meaning: 'Cái chăn, bị (bị động)' }
    ]
  },
  {
    radical: '疒',
    original: '疒',
    pinyin: 'nè',
    vietnamese: 'Nạch (Bệnh tật)',
    meaning: 'Liên quan đến đau ốm, bệnh tật, vết thương hoặc cơ thể suy yếu.',
    examples: [
      { word: '病', pinyin: 'bìng', meaning: 'Ốm, bệnh tật' },
      { word: '疼', pinyin: 'téng', meaning: 'Đau đớn' },
      { word: '瘦', pinyin: 'shòu', meaning: 'Gầy gò, ốm yếu' }
    ]
  },
  {
    radical: '走',
    original: '走',
    pinyin: 'zǒu',
    vietnamese: 'Tẩu (Đi / Chạy)',
    meaning: 'Liên quan đến di chuyển bằng chân, đi bộ nhanh hoặc chạy.',
    examples: [
      { word: '起', pinyin: 'qǐ', meaning: 'Đứng dậy, bắt đầu' },
      { word: '越', pinyin: 'yuè', meaning: 'Vượt qua, càng...' },
      { word: '超', pinyin: 'chāo', meaning: 'Vượt quá, siêu đẳng' }
    ]
  },
  {
    radical: '雨',
    original: '雨',
    pinyin: 'yǔ',
    vietnamese: 'Vũ (Mưa)',
    meaning: 'Liên quan đến thời tiết, nước mưa, hiện tượng thiên nhiên trên trời.',
    examples: [
      { word: '雪', pinyin: 'xuě', meaning: 'Tuyết' },
      { word: '雷', pinyin: 'léi', meaning: 'Sấm sét' },
      { word: '零', pinyin: 'líng', meaning: 'Số không, mưa lác đác' }
    ]
  },
  {
    radical: '釒',
    original: '金',
    pinyin: 'jīn',
    vietnamese: 'Kim (Kim loại / Phồn thể)',
    meaning: 'Dạng gốc phồn thể của bộ kim, đại diện cho vàng, kim khí quý báu.',
    examples: [
      { word: '鐘', pinyin: 'zhōng', meaning: 'Cái chuông, đồng hồ' },
      { word: '鐵', pinyin: 'tiě', meaning: 'Sắt (phồn thể)' },
      { word: '銀', pinyin: 'yín', meaning: 'Bạc (phồn thể)' }
    ]
  },
  {
    radical: '飠',
    original: '食',
    pinyin: 'shí',
    vietnamese: 'Thực (Ăn uống / Phồn thể)',
    meaning: 'Dạng gốc phồn thể của bộ thực, biểu thị hoạt động ăn uống nấu nướng.',
    examples: [
      { word: '飯', pinyin: 'fàn', meaning: 'Cơm (phồn thể)' },
      { word: '館', pinyin: 'guǎn', meaning: 'Quán ăn, hội quán' },
      { word: '飲', pinyin: 'yǐn', meaning: 'Uống nước' }
    ]
  },
  {
    radical: '糸',
    original: '糸',
    pinyin: 'mì',
    vietnamese: 'Mịch (Tơ tằm / Phồn thể)',
    meaning: 'Dạng gốc phồn thể của bộ mịch, liên quan đến dây thừng, sợi tơ, liên kết.',
    examples: [
      { word: '紅', pinyin: 'hóng', meaning: 'Màu đỏ (phồn thể)' },
      { word: '紙', pinyin: 'zhǐ', meaning: 'Trang giấy' },
      { word: '線', pinyin: 'xiàn', meaning: 'Sợi dây, đường thẳng' }
    ]
  },
  {
    radical: '馬',
    original: '馬',
    pinyin: 'mǎ',
    vietnamese: 'Mã (Ngựa / Phồn thể)',
    meaning: 'Dạng gốc phồn thể của bộ mã, liên quan đến loài ngựa hoặc tốc độ nhanh.',
    examples: [
      { word: '騎', pinyin: 'qí', meaning: 'Cưỡi ngựa, lái xe' },
      { word: '驗', pinyin: 'yàn', meaning: 'Thử nghiệm, kiểm tra' },
      { word: '驚', pinyin: 'jīng', meaning: 'Kinh hãi, giật mình' }
    ]
  }
];

export default function RadicalPanel({ apiKey }) {
  const [selectedRadical, setSelectedRadical] = useState(COMMON_RADICALS[0]);
  const [activeChar, setActiveChar] = useState(COMMON_RADICALS[0].radical);
  const [explanation, setExplanation] = useState('');
  const [loadingExplanation, setLoadingExplanation] = useState(false);
  const [copiedText, setCopiedText] = useState(null);
  
  const writerContainerRef = useRef(null);
  const [writer, setWriter] = useState(null);

  // Reset activeChar khi đổi bộ thủ
  useEffect(() => {
    setActiveChar(selectedRadical.radical);
    setExplanation('');
  }, [selectedRadical]);

  // Khởi tạo HanziWriter vẽ nét chữ
  useEffect(() => {
    if (!activeChar || !writerContainerRef.current) return;

    writerContainerRef.current.innerHTML = '';
    
    // Tạo HanziWriter cho chữ đang chọn
    const activeWriter = HanziWriter.create(writerContainerRef.current, activeChar.charAt(0), {
      width: 140,
      height: 140,
      padding: 10,
      strokeColor: '#0284c7', // Màu xanh dương làm nét chính
      outlineColor: '#cbd5e1', // Đường nét mờ xám
      showOutline: true,
      delayBetweenStrokes: 300,
    });

    setWriter(activeWriter);
    activeWriter.animateCharacter();

    return () => {
      // Dọn dẹp
    };
  }, [activeChar]);

  const handleAnimate = () => {
    if (writer) writer.animateCharacter();
  };

  const handleQuiz = () => {
    if (writer) writer.quiz();
  };

  const handleReset = () => {
    if (writer) {
      writer.cancelQuiz();
      writer.showCharacter();
      writer.animateCharacter();
    }
  };

  const handleExplainAI = async () => {
    if (!apiKey) {
      alert('Huynh hãy nhập Gemini API Key ở thanh cấu hình phía trên thì Tuyết Nhi mới giảng bài được nhé!');
      return;
    }
    
    setLoadingExplanation(true);
    setExplanation('');
    
    try {
      const resultText = await explainRadical(
        selectedRadical.vietnamese,
        selectedRadical.radical,
        selectedRadical.meaning,
        apiKey
      );
      setExplanation(resultText);
    } catch (err) {
      console.error(err);
      setExplanation(`Tuyết Nhi xin lỗi huynh, đã xảy ra lỗi trong quá trình kết nối AI: ${err.message}`);
    } finally {
      setLoadingExplanation(false);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 1500);
  };

  return (
    <div className="radical-panel glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* Tiêu đề Panel */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
        <BookOpen className="text-accent" style={{ color: 'var(--accent-primary)' }} />
        <div>
          <h3 style={{ margin: 0, fontSize: '18px' }}>Học 36 Bộ Thủ Thông Dụng</h3>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>Nắm vững các mảnh ghép tạo nên hàng nghìn chữ Hán</p>
        </div>
      </div>

      <div className="radical-main-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '20px', alignItems: 'start' }}>
        
        {/* Cột trái: Lưới 36 bộ thủ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Chọn bộ thủ để bắt đầu học:</span>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(65px, 1fr))', 
            gap: '8px', 
            maxHeight: '380px', 
            overflowY: 'auto',
            paddingRight: '6px',
            background: 'var(--glass-bg-inner)',
            padding: '12px',
            borderRadius: '12px',
            border: '1px solid var(--glass-border)'
          }}>
            {COMMON_RADICALS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedRadical(item)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '8px 4px',
                  borderRadius: '10px',
                  border: selectedRadical.radical === item.radical 
                    ? '2px solid var(--accent-primary)' 
                    : '1px solid var(--glass-border)',
                  background: selectedRadical.radical === item.radical 
                    ? 'rgba(2, 132, 199, 0.1)' 
                    : 'var(--glass-bg-inner-light)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  color: selectedRadical.radical === item.radical ? 'var(--accent-dark)' : 'var(--text-primary)'
                }}
                className="radical-card-btn"
              >
                <span style={{ fontFamily: 'var(--font-hanzi)', fontSize: '24px', fontWeight: 'bold' }}>{item.radical}</span>
                <span style={{ fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%', textAlign: 'center', marginTop: '2px', color: 'var(--text-secondary)' }}>{item.pinyin}</span>
              </button>
            ))}
          </div>
          
          {/* Hộp giải nghĩa của bộ thủ được chọn */}
          <div style={{
            background: 'var(--glass-bg-inner)',
            border: '1px solid var(--glass-border)',
            borderRadius: '14px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginTop: '4px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ margin: 0, fontSize: '16px', display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                Bộ thủ: <span style={{ fontFamily: 'var(--font-hanzi)', fontSize: '26px', fontWeight: 'bold', color: 'var(--accent-dark)' }}>{selectedRadical.radical}</span>
                {selectedRadical.original !== selectedRadical.radical && (
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>(Gốc: {selectedRadical.original})</span>
                )}
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>({selectedRadical.pinyin})</span>
              </h4>
              
              <div style={{ display: 'flex', gap: '6px' }}>
                <button 
                  onClick={() => handleCopy(selectedRadical.radical)}
                  className="btn-frost-secondary" 
                  style={{ padding: '6px 10px', fontSize: '12px' }}
                  title="Sao chép bộ thủ"
                >
                  {copiedText === selectedRadical.radical ? <Check size={13} style={{ color: '#10b981' }} /> : <Copy size={13} />}
                </button>
                <button 
                  onClick={handleExplainAI}
                  className="btn-frost" 
                  style={{ padding: '6px 12px', fontSize: '12px' }}
                  disabled={loadingExplanation}
                >
                  <Sparkles size={13} style={{ marginRight: '4px' }} /> Giảng Giải Bằng AI
                </button>
              </div>
            </div>
            
            <p style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>Tên Hán Việt: <span style={{ color: 'var(--accent-dark)' }}>{selectedRadical.vietnamese}</span></p>
            <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--text-primary)', lineHeight: '1.5' }}>
              <strong>Biểu thị ý nghĩa:</strong> {selectedRadical.meaning}
            </p>
            
            {/* Chữ ví dụ */}
            <div style={{ marginTop: '4px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>Chữ ví dụ tiêu biểu:</span>
              <div className="radical-examples-container" style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                {selectedRadical.examples.map((ex, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setActiveChar(ex.word)}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      padding: '8px',
                      background: activeChar === ex.word ? 'rgba(2, 132, 199, 0.08)' : 'var(--glass-bg-inner-light)',
                      border: activeChar === ex.word 
                        ? '1.5px solid var(--accent-primary)' 
                        : '1px solid var(--glass-border)',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    title="Nhấp để vẽ nét chữ này"
                  >
                    <span style={{ fontFamily: 'var(--font-hanzi)', fontSize: '22px', fontWeight: 'bold', color: 'var(--accent-dark)' }}>{ex.word}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{ex.pinyin}</span>
                    <span style={{ fontSize: '11.5px', marginTop: '2px', textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%', whiteSpace: 'nowrap' }}>{ex.meaning}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>

        {/* Cột phải: Luyện viết chữ của HanziWriter & AI Lecture */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Tập viết chữ đang chọn:</span>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'var(--glass-bg-inner)',
            border: '1px solid var(--glass-border)',
            borderRadius: '16px',
            padding: '16px',
            gap: '12px'
          }}>
            
            {/* Khung vẽ nét Tianzige */}
            <div style={{
              position: 'relative',
              background: '#ffffff',
              border: '2px solid #bae6fd',
              borderRadius: '16px',
              padding: '10px',
              width: '160px',
              height: '160px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              boxShadow: 'inset 0 0 10px rgba(56, 189, 248, 0.05)',
            }}>
              {/* Lưới chữ thập mờ */}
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
                <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: '1px', borderTop: '1px dashed rgba(2, 132, 199, 0.15)' }}></div>
                <div style={{ position: 'absolute', left: '50%', top: 0, width: '1px', height: '100%', borderLeft: '1px dashed rgba(2, 132, 199, 0.15)' }}></div>
              </div>
              
              <div ref={writerContainerRef} style={{ zIndex: 1 }}></div>
            </div>

            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', textAlign: 'center' }}>
              Đang viết: <strong style={{ fontFamily: 'var(--font-hanzi)', fontSize: '16px', color: 'var(--accent-dark)' }}>{activeChar}</strong>
            </div>

            {/* Cụm điều khiển nét vẽ */}
            <div style={{ display: 'flex', gap: '6px', width: '100%', justifyContent: 'center' }}>
              <button className="btn-frost" onClick={handleAnimate} style={{ fontSize: '12px', padding: '6px 12px' }}>
                <Play size={12} /> Vẽ Nét
              </button>
              <button className="btn-frost-secondary" onClick={handleQuiz} style={{ fontSize: '12px', padding: '6px 12px' }}>
                <PenTool size={12} /> Viết Thử
              </button>
              <button className="btn-frost-secondary" onClick={handleReset} style={{ fontSize: '12px', padding: '6px 12px' }}>
                <RefreshCw size={12} /> Vẽ Lại
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Vùng hiển thị bài giảng bằng AI (Nằm dưới cùng, trải dài) */}
      {(loadingExplanation || explanation) && (
        <div style={{
          marginTop: '12px',
          padding: '16px',
          borderRadius: '16px',
          border: '1px solid var(--glass-border)',
          background: 'var(--glass-bg-inner-light)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px dashed var(--glass-border)', paddingBottom: '8px' }}>
            <Sparkles size={16} style={{ color: 'var(--accent-primary)' }} />
            <h4 style={{ margin: 0, fontSize: '15px' }}>Giáo án Thủy Mặc - Bài Giảng Của Tuyết Nhi</h4>
          </div>
          
          {loadingExplanation ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '16px', justifyContent: 'center', color: 'var(--text-secondary)' }}>
              <span className="loading-dots">⏳</span>
              <span style={{ fontSize: '14px', fontStyle: 'italic' }}>Tuyết Nhi đang tra cứu điển tích cổ bản và chuẩn bị giáo án, huynh đợi một chút nhé...</span>
            </div>
          ) : (
            <div style={{ 
              fontSize: '14.5px', 
              color: 'var(--text-primary)', 
              lineHeight: '1.6', 
              whiteSpace: 'pre-line',
              background: 'rgba(255, 255, 255, 0.4)',
              padding: '12px 16px',
              borderRadius: '10px'
            }}>
              {explanation}
            </div>
          )}
        </div>
      )}

      {/* Thêm style CSS cục bộ */}
      <style dangerouslySetInnerHTML={{__html: `
        .radical-card-btn:hover {
          border-color: var(--accent-primary) !important;
          box-shadow: 0 4px 12px rgba(2, 132, 199, 0.08);
          transform: translateY(-1px);
        }
      `}} />

    </div>
  );
}
