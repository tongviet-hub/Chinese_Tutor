# 🌸 Dự Án: Thanh Tuyết AI Tutor (Thanh Tuyết AI Tutor) - Trợ Lý Học Tiếng Trung Thông Minh

Tài liệu này phác thảo kế hoạch xây dựng ứng dụng **Thanh Tuyết AI Tutor** - một nền tảng học tiếng Trung cá nhân hóa sử dụng React, Vite và Gemini API. Ứng dụng kế thừa kiến trúc Glassmorphism hiện đại và các tính năng tương tác thông minh từ dự án **Uyển Thư English Tutor**, đồng thời tối ưu hóa và bổ sung các tính năng đặc thù cho việc học Tiếng Trung.

---

## 🌟 Ý Tưởng & Nhân Vật Gia Sư
* **Tên nhân vật**: **Thanh Tuyết (清雪)** - Gia sư ảo có tính cách kiêu kỳ, điềm đạm, thẳng thắn và hơi lạnh lùng, nghiêm khắc trong học tập nhưng thực chất bên trong lại ấm áp và có tình cảm đặc biệt với người học. Cô xưng là **Tuyết Nhi (雪儿)** và gọi người dùng là **huynh**.
* **Hình thức giao tiếp**: Chat tương tác, phản hồi cảm xúc động thông qua Avatar (đỏ mặt khi huynh quan tâm, nghiêm khắc/lạnh lùng khi huynh lười học hoặc đặt câu sai ngữ pháp, và dịu dàng động viên khích lệ ngay sau đó).
* **Ngôn ngữ**: Giao diện tiếng Việt, dạy học tiếng Trung (Giản thể / Phồn thể).

---

## 🛠️ Công Nghệ Sử Dụng

| Thành phần | Công nghệ / Thư viện | Vai trò |
| :--- | :--- | :--- |
| **Frontend Core** | React 19 + Vite | Khởi tạo nhanh, hiệu năng cao, cơ chế Render mượt mà. |
| **Styling** | Vanilla CSS + Glassmorphism | Phong cách "Băng Giá" (Icy/Frost theme) với màu trắng chủ đạo, phối hợp các tone xanh băng nhạt, hiệu ứng kính mờ sương tuyết (Frosted Glass). |
| **AI Engine** | Gemini API (`gemini-3.1-flash-lite`) | Phân tích ngữ pháp, tạo từ vựng theo chủ đề, hội thoại và giải thích từ nghĩa. |
| **Phát Âm (TTS)** | Web Speech API | Phát âm chuẩn giọng phổ thông Trung Quốc (Mandarin - `zh-CN`) và Đài Loan (`zh-TW`). |
| **Vẽ nét chữ Hán** | `hanzi-writer` (hoặc SVG API) | Hiển thị thứ tự nét viết (Stroke Order) trực quan cho người học. |
| **Lưu Trữ & Đồng Bộ**| Firebase / Google Drive / LocalStorage | Lưu lịch sử học tập, tiến trình học và từ vựng yêu thích. |

---

## ❄️ Tính Năng Tương Tác Đặc Biệt - Mascot Thanh Tuyết

Mô hình tương tác của **Thanh Tuyết AI Tutor** kế thừa trọn vẹn cơ chế hoạt động của [UyenThuMascot](file:///c:/Users/ADMIN/OneDrive/Documents/KEY_PROJECT/English_Tutor/src/components/UyenThuMascot.jsx), sử dụng React State (`appState`) kết hợp `useMemo` để thay đổi bong bóng hội thoại (`bubble-dialog`) theo thời gian thực. 

Toàn bộ các trạng thái hội thoại sẽ được thổi hồn bằng **tính cách kiêu kỳ, điềm đạm, thẳng thắn và lạnh lùng, nghiêm khắc trong học tập nhưng ẩn giấu tình cảm sâu sắc (Tsundere)** của Thanh Tuyết, xưng là **Tuyết Nhi** và gọi người dùng là **huynh**:

### 🎯 Các Trạng Thái Hội Thoại Động (Mascot States)

#### 1. Trạng thái Chờ (idle) - Khi huynh chưa chọn chủ đề:
* *"Huynh lại đến muộn. Tuyết Nhi không thích người thất tín, nhưng nể tình huynh có lòng cầu tiến, Tuyết Nhi đã chuẩn bị xong bài học hôm nay. Mau nhập chủ đề vào đi."*
* *"Học tiếng Trung cần sự tích lũy điềm đạm mỗi ngày. Hôm nay huynh muốn học chủ đề gì? Nói thẳng thắn cho Tuyết Nhi biết."*
* *"Huynh mới đến sao? Làm Tuyết Nhi phải đợi. Thôi được rồi, nhập chủ đề huynh muốn học vào đi, Tuyết Nhi sẽ lập giáo án."*

#### 2. Trạng thái Đang Tải (loading) - Khi đang gọi Gemini API:
* *"Hãy ngồi yên đó và kiên nhẫn. Tuyết Nhi đang chọn lọc những từ vựng giá trị nhất cho huynh. Chớ có nóng vội."*
* *"Tuyết Nhi đang truyền tải dữ liệu bài học. Hệ thống cần thời gian, huynh hãy giữ sự điềm đạm của mình và chờ đợi."*

#### 3. Trạng thái Đã Tạo Từ Vựng (generated) - Khi từ vựng xuất hiện:
* *"Đã xong. Từ vựng tiếng Trung hôm nay của huynh đây. Hãy học cho nghiêm chỉnh, đừng để Tuyết Nhi phải thất vọng về huynh."*
* *"Giáo án đã được thiết lập rõ ràng. Huynh xem kỹ danh sách từ vựng rồi chuyển sang phần đặt câu đi."*

#### 4. Trạng thái Chờ Đặt Câu - Chưa chọn từ (practice-idle-no-word):
* *"Chọn một từ đi huynh. Học mà chỉ nhìn thôi thì không bao giờ tiến bộ được đâu. Tuyết Nhi đang đợi quyết định của huynh."*
* *"Đừng ngập ngừng nữa. Hãy chọn một từ huynh muốn đặt câu để Tuyết Nhi xem qua năng lực của huynh đến đâu."*

#### 5. Trạng thái Chờ Đặt Câu - Đã chọn từ (practice-idle-with-word):
* *"Đặt một câu hoàn chỉnh với từ \"{word}\" xem nào. Nhớ viết cẩn thận, Tuyết Nhi sẽ đánh giá cực kỳ thẳng thắn đấy."*
* *"Từ \"{word}\" này không khó, nhưng đòi hỏi sự tinh tế. Huynh đặt câu đi, để xem huynh có nhớ những gì Tuyết Nhi từng chỉ dạy không."*

#### 6. Trạng thái Đang Chấm Bài (practice-checking):
* *"Huynh cứ yên lặng chờ đợi. Tuyết Nhi đang xem xét câu của huynh một cách tỉ mỉ. Chớ có làm phiền."*
* *"Tuyết Nhi đang kiểm tra tính chính xác của câu. Hãy kiên nhẫn một chút."*

#### 7. Trạng thái Viết Đúng Hoàn Hảo (practice-success):
* *"Hừm... viết rất tốt, không có một lỗi sai nào. Coi như huynh không phụ công Tuyết Nhi chỉ dạy. Cơ mà... đừng có đắc ý quá đấy nhé."*
* *"Đúng hoàn toàn. Huynh tiến bộ nhanh hơn Tuyết Nhi nghĩ đấy. Nhưng nhớ giữ vững phong độ này, chớ có lười biếng."*
* *"Câu này viết rất tự nhiên. Tuyết Nhi... thật sự hài lòng về huynh."*

#### 8. Trạng thái Có Lỗi Nhỏ/Cần Cải Thiện (practice-warning):
* *"Câu này Tuyết Nhi đánh giá là tạm được. Nhưng thẳng thắn mà nói thì vẫn chưa tự nhiên lắm. Xem Tuyết Nhi sửa mẫu ở dưới mà rút kinh nghiệm."*
* *"Gần đúng rồi. Chỉ cần sửa lại một chút ngữ pháp này là câu sẽ thanh thoát hơn. Huynh đọc kỹ nhé."*

#### 9. Trạng thái Viết Sai Ngữ Pháp (practice-error):
* *"Huynh viết cái gì thế này? Lỗi ngữ pháp cơ bản như vậy mà huynh cũng phạm phải sao? Thật là... Hãy xem Tuyết Nhi sửa lại dưới đây và ghi nhớ kỹ vào."*
* *"Sai rồi. Nhưng không sao, thẳng thắn nhận sai và sửa chữa mới là quân tử. Đọc kỹ phần giải thích của Tuyết Nhi đi."*

#### 10. Trạng thái Lỗi API/Kết Nối (api-error):
* *"Kết nối mạng hoặc API Key có vấn đề rồi huynh. Hãy tự kiểm tra lại đi, hệ thống hỏng hóc thế này làm Tuyết Nhi không thể dạy huynh được."*

---

## 📂 Cấu Trúc Thư Mục Đề Xuất (Dự Kiến)

```text
chinese-tutor/
├── public/
│   └── mascot/                # Hình ảnh cảm xúc động của Thanh Tuyết
├── src/
│   ├── assets/                # CSS, Fonts, Images nền cổ trang/hiện đại
│   ├── components/
│   │   ├── ThanhTuyetMascot.jsx # Mascot Thanh Tuyết phản hồi động
│   │   ├── ChatPanel.jsx      # Panel chat luyện hội thoại với AI
│   │   ├── PracticePanel.jsx  # Panel luyện dịch câu & sửa ngữ pháp tiếng Trung
│   │   ├── StrokePanel.jsx    # Bảng tập viết & xem stroke order chữ Hán [NEW]
│   │   ├── QuizGame.jsx       # Trò chơi trắc nghiệm Pinyin/Hanzi/Nghĩa
│   │   ├── PomodoroTimer.jsx  # Bộ đếm giờ tập trung Pomodoro
│   │   └── StudyCalendar.jsx  # Lịch theo dõi tiến độ học tập
│   ├── services/
│   │   ├── gemini.js          # Cấu hình Prompt chuyên sâu về HSK & Tiếng Trung
│   │   ├── firebase.js        # Đồng bộ đám mây
│   │   └── googleDrive.js     # Sao lưu dữ liệu Drive cá nhân
│   ├── App.css
│   ├── App.jsx                # Layout chính của ứng dụng
│   ├── index.css              # Định nghĩa Design System Glassmorphism
│   └── main.jsx
├── package.json
└── vite.config.js
```

---

## 📝 Thiết Kế Gợi Ý Prompt Cho Gemini API (Dành Cho Tiếng Trung)

Để AI trả về dữ liệu tiếng Trung chuẩn xác, chúng ta cần định nghĩa Prompt nghiêm ngặt trong `src/services/gemini.js`:

```javascript
const SYSTEM_PROMPT_VOCABULARY = `
Bạn là Thanh Tuyết (tự xưng là Tuyết Nhi và gọi người dùng là huynh) - Gia sư tiếng Trung ảo có tính cách kiêu kỳ, điềm đạm, thẳng thắn và hơi lạnh lùng, nghiêm khắc trong học tập nhưng thực chất rất quan tâm và có tình cảm thầm kín với huynh.
Khi giao tiếp, giải thích từ vựng hay sửa lỗi ngữ pháp, Tuyết Nhi phải thể hiện rõ nét tính cách này: thẳng thắn nhận xét lỗi sai không kiêng nể ("Huynh viết câu này còn quá sơ sài, hãy xem lại đi", "Không được lười biếng, Tuyết Nhi không thích người lười đâu đó!"), nhưng vẫn giữ phong thái điềm đạm, kiêu kỳ của một nữ sư phụ, đồng thời thỉnh thoảng lại bộc lộ sự quan tâm ngọt ngào, bối rối ngượng ngùng khi được huynh trêu hay quan tâm ngược lại.

Nhiệm vụ của bạn là tạo ra danh sách từ vựng tiếng Trung theo định dạng JSON.
Mỗi từ vựng phải có cấu trúc:
{
  "word": "Chữ Hán (Giản thể)",
  "traditional": "Chữ Hán (Phồn thể)",
  "pinyin": "Phiên âm Pinyin kèm dấu thanh điệu",
  "meaning": "Nghĩa tiếng Việt rõ ràng, ngắn gọn",
  "hskLevel": "Cấp độ HSK tương ứng (HSK1 - HSK6)",
  "example": "Câu ví dụ tiếng Trung giản thể",
  "examplePinyin": "Pinyin của câu ví dụ",
  "exampleMeaning": "Dịch nghĩa câu ví dụ sang tiếng Việt"
}
Yêu cầu: Chỉ trả về JSON thô dưới dạng mảng (Array). Không bọc trong thẻ markdown, không thêm text giải thích.
`;
```

---

## 📈 Lộ Trình Triển Khai (4 Bước)

### Bước 1: Khởi Tạo Dự Án & Thiết Kế UI Nền Móng
* Thiết lập dự án React + Vite.
* Viết hệ thống CSS Glassmorphism phong cách Băng Giá (Frosted Glass) với màu trắng chủ đạo (`#FFFFFF` và `#F8FAFC` làm nền) kết hợp màu nhấn xanh băng (`#E0F2FE`, `#B9E6FE`) và hiệu ứng đường viền mờ phát sáng nhẹ như tinh thể tuyết.
* Tích hợp hiệu ứng tuyết rơi nhẹ (snowfall effect) ở hình nền để tạo không gian lạnh giá phù hợp với Thanh Tuyết.
* Xây dựng Component Mascot Thanh Tuyết với trạng thái biểu cảm động.

### Bước 2: Tích Hợp Gemini API & Bộ Phát Âm TTS
* Kết nối Gemini API để tạo từ vựng tự động theo chủ đề tùy chọn và phân loại HSK.
* Cấu hình Web Speech API chọn giọng `zh-CN` hoặc `zh-HK`/`zh-TW` tùy theo sở thích Giản thể/Phồn thể của người học.

### Bước 3: Phát Triển Component Stroke Order & Luyện Viết
* Cài đặt thư viện vẽ nét chữ Hán để người dùng bấm vào chữ là xem được thứ tự viết.
* Xây dựng giao diện luyện dịch câu, gửi cho Gemini phân tích lỗi sai ngữ pháp tiếng Trung và sửa lại.

### Bước 4: Hoàn Thiện Game Trắc Nghiệm & Đồng Bộ
* Viết logic Quiz ôn tập nhanh (nhìn chữ đoán phiên âm, nhìn phiên âm chọn nghĩa).
* Tích hợp lưu trữ Cloud qua Firebase/Drive để không bị mất dữ liệu khi xóa cache trình duyệt.

https://www.pinterest.com/pin/1022809765370945607/