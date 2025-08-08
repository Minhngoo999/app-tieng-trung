# Ứng Dụng Học Tiếng Trung với AI

Ứng dụng học tiếng Trung hiện đại với AI Grok và real-time collaboration, hỗ trợ nhiều người học cùng lúc.

## 🚀 Tính Năng Chính

### 1. **Chatbox Học Tập Nhóm** 💬
- Nhiều người có thể cùng trò chuyện và học chung trong một phòng
- Real-time messaging với Socket.IO
- Chia sẻ từ vựng và câu ví dụ
- Giao diện dark theme hiện đại

### 2. **Flashcard Tương Tác** 🎴
- Hiển thị từ vựng (Tiếng Việt ↔ Chữ Hán + Phiên âm)
- Lật thẻ với animation 3D mượt mà
- Đồng bộ trạng thái giữa các thành viên
- Chọn chủ đề học tập

### 3. **Tra Từ Thông Minh** 🔍
- Tìm kiếm theo nghĩa tiếng Việt, chữ Hán hoặc phiên âm
- Kết quả tìm kiếm real-time
- Chi tiết từ vựng với ghi chú
- AI tạo câu mẫu (simulated)

### 4. **AI Tạo Câu Ví Dụ** 🤖
- Tích hợp AI Grok để tạo câu ví dụ (có thể dùng simulated)
- Câu mẫu bằng tiếng Trung có chứa từ được chọn
- Kèm dịch nghĩa tiếng Việt
- Copy câu mẫu dễ dàng

### 5. **Quiz Nhóm** 🎯
- Kiểm tra kiến thức với câu hỏi đa dạng
- Chọn chủ đề và số câu hỏi
- Hiển thị kết quả đúng/sai ngay lập tức
- Thống kê điểm số và độ chính xác

### 6. **Phân Loại Từ Vựng** 📂
- Tự động phân loại theo chủ đề từ cột "Note"
- AI hỗ trợ phân loại thông minh
- Quản lý từ vựng theo nhóm
- Xem preview từ vựng trong mỗi chủ đề

### 7. **Lộ Trình Học Cá Nhân** 📚
- Tạo kế hoạch học tập cá nhân hóa
- Chọn chủ đề và số từ mỗi ngày
- Theo dõi tiến độ học tập
- Đề xuất từ AI để cải thiện

### 8. **Upload Excel** 📊
- Upload file Excel chứa từ vựng
- Tự động phân loại và xử lý dữ liệu
- Tải template mẫu
- Thống kê dữ liệu chi tiết

## 🛠️ Công Nghệ Sử Dụng

### Frontend
- **React 18** - UI Framework
- **React Router** - Navigation
- **Socket.IO Client** - Real-time communication
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **Socket.IO** - Real-time communication
- **Multer** - File upload handling
- **XLSX** - Excel file processing

### AI Integration
- **Grok AI API** - AI features
- **Real-time processing** - Instant responses

## 📦 Cài Đặt

### Yêu Cầu Hệ Thống
- Node.js 16+ 
- npm hoặc yarn
- Git

### Bước 1: Tạo Project Structure

#### Chọn vị trí tạo project:
```bash
# Ví dụ: tạo trong thư mục Desktop
cd ~/Desktop

# Hoặc tạo trong thư mục Documents
cd ~/Documents

# Hoặc tạo trong thư mục Downloads
cd ~/Downloads
```

#### Tạo thư mục gốc và cấu trúc:
```bash
# Tạo thư mục gốc (đặt ở nơi bạn muốn)
mkdir chinese-learning-app
cd chinese-learning-app

# Tạo cấu trúc thư mục đầy đủ
mkdir -p public
mkdir -p src
mkdir -p src/components
mkdir -p src/services
mkdir -p src/utils
mkdir -p server
```

#### Giải thích các thư mục:
- `public/` - Chứa file HTML và manifest (file tĩnh)
- `src/` - Chứa code React (JavaScript/JSX)
- `src/components/` - Chứa các component React
- `src/services/` - Chứa các service (API calls)
- `src/utils/` - Chứa các utility functions
- `server/` - Chứa code Node.js backend

#### Cấu trúc thư mục sẽ như sau:
```
chinese-learning-app/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   ├── Home.js
│   │   ├── Room.js
│   │   ├── Flashcard.js
│   │   ├── Dictionary.js
│   │   ├── Quiz.js
│   │   ├── StudyPlan.js
│   │   └── ExcelManager.js
│   ├── services/
│   ├── utils/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── server/
│   ├── index.js
│   ├── package.json
│   └── .env
├── package.json
└── README.md
```

### Bước 2: Tạo Files và Cài Đặt Dependencies

#### Tạo các file cần thiết:
```bash
# Tạo file package.json cho frontend (thư mục gốc)
touch package.json

# Tạo file package.json cho server
touch server/package.json

# Tạo file HTML chính
touch public/index.html

# Tạo file manifest cho PWA
touch public/manifest.json

# Tạo các file React chính
touch src/index.js
touch src/index.css
touch src/App.js
touch src/App.css

# Tạo các component files
touch src/components/Navigation.js
touch src/components/Home.js
touch src/components/Room.js
touch src/components/Flashcard.js
touch src/components/Dictionary.js
touch src/components/Quiz.js
touch src/components/StudyPlan.js
touch src/components/ExcelManager.js

# Tạo server files
touch server/index.js
touch server/env.example

# Tạo file README
touch README.md
```

#### Giải thích loại file:
- **package.json** - File cấu hình npm (JSON)
- **index.html** - File HTML chính (HTML)
- **manifest.json** - File cấu hình PWA (JSON)
- **index.js** - File entry point React (JavaScript)
- **index.css** - File CSS global (CSS)
- **App.js** - Component chính React (JavaScript/JSX)
- **App.css** - CSS cho App component (CSS)
- **Navigation.js** - Component navigation (JavaScript/JSX)
- **Home.js** - Component trang chủ (JavaScript/JSX)
- **Room.js** - Component phòng chat (JavaScript/JSX)
- **Flashcard.js** - Component flashcard (JavaScript/JSX)
- **Dictionary.js** - Component tra từ (JavaScript/JSX)
- **Quiz.js** - Component quiz (JavaScript/JSX)
- **StudyPlan.js** - Component kế hoạch học (JavaScript/JSX)
- **ExcelManager.js** - Component quản lý Excel (JavaScript/JSX)
- **server/index.js** - Server Node.js (JavaScript)
- **server/env.example** - Template environment (Text)
- **README.md** - File hướng dẫn (Markdown)

#### Kiểm tra cấu trúc đã tạo:
```bash
# Kiểm tra thư mục đã tạo
ls -la

# Kiểm tra thư mục src
ls -la src/

# Kiểm tra thư mục components
ls -la src/components/

# Kiểm tra thư mục server
ls -la server/
```

#### Cài đặt dependencies:
```bash
# Frontend dependencies (thư mục gốc)
npm install react react-dom react-scripts react-router-dom socket.io-client xlsx lucide-react framer-motion react-hot-toast axios uuid react-beautiful-dnd react-confetti

# Dev dependencies
npm install --save-dev concurrently nodemon

# Server dependencies
cd server
npm install express socket.io cors multer xlsx axios dotenv uuid
npm install --save-dev nodemon
cd ..
```

#### Kiểm tra cài đặt:
```bash
# Kiểm tra node_modules đã tạo
ls -la node_modules/

# Kiểm tra package.json
cat package.json

# Kiểm tra server node_modules
ls -la server/node_modules/
```

### Bước 3: Cấu Hình Môi Trường

#### Tạo file `.env` trong thư mục `server`:
```bash
cd server
cp env.example .env
```

#### Chỉnh sửa file `.env`:
```bash
nano .env
```
Thêm nội dung:
```env
PORT=5000
GROK_API_KEY=your_grok_api_key_here
GROK_API_URL=https://api.grok.ai/v1
FRONTEND_URL=http://localhost:3000
```

#### Kiểm tra file đã tạo:
```bash
# Kiểm tra file .env
ls -la .env

# Xem nội dung file
cat .env
```

### Bước 4: Copy Code vào Files

#### Copy code vào từng file cụ thể:

**1. File package.json (thư mục gốc):**
```bash
# Mở file để edit bằng nano (terminal editor)
nano package.json

# Hoặc mở bằng VS Code (nếu có cài)
code package.json

# Hoặc mở bằng editor khác
notepad package.json  # Windows
open -e package.json  # Mac
```
Copy nội dung JSON từ file `package.json` đã tạo ở trên.

**Lưu ý:** 
- File này phải ở **thư mục gốc** (chinese-learning-app/)
- Đây là file **JSON** nên cần đúng format
- Sau khi edit, nhấn `Ctrl+X` rồi `Y` để lưu (nano)

**2. File server/package.json:**
```bash
# Mở file trong thư mục server
nano server/package.json

# Hoặc
code server/package.json
```
Copy nội dung JSON từ file `server/package.json` đã tạo.

**Lưu ý:** File này phải ở **thư mục server/** (chinese-learning-app/server/)

**3. File public/index.html:**
```bash
# Mở file HTML chính
nano public/index.html

# Hoặc
code public/index.html
```
Copy nội dung HTML template.

**Lưu ý:** Đây là file **HTML** chính của ứng dụng

**4. File public/manifest.json:**
```bash
# Mở file manifest
nano public/manifest.json

# Hoặc
code public/manifest.json
```
Tạo nội dung JSON:
```json
{
  "name": "Học Tiếng Trung",
  "short_name": "Chinese Learning",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0a0a0a",
  "theme_color": "#667eea"
}
```

**Lưu ý:** Đây là file **JSON** cho PWA (Progressive Web App)

**5. File src/index.js:**
```bash
# Mở file entry point React
nano src/index.js

# Hoặc
code src/index.js
```
Copy nội dung React entry point.

**Lưu ý:** Đây là file **JavaScript** entry point của React app

**6. File src/index.css:**
```bash
# Mở file CSS global
nano src/index.css

# Hoặc
code src/index.css
```
Copy nội dung CSS dark theme.

**Lưu ý:** Đây là file **CSS** global với dark theme

**7. File src/App.js:**
```bash
# Mở file component chính
nano src/App.js

# Hoặc
code src/App.js
```
Copy nội dung main App component.

**Lưu ý:** Đây là file **JavaScript/JSX** component chính

**8. File src/App.css:**
```bash
# Mở file CSS cho App
nano src/App.css

# Hoặc
code src/App.css
```
Copy nội dung App styles.

**Lưu ý:** Đây là file **CSS** cho App component

**9. Các component files (tất cả đều là JavaScript/JSX):**
```bash
# Navigation component
nano src/components/Navigation.js

# Home component  
nano src/components/Home.js

# Room component
nano src/components/Room.js

# Flashcard component
nano src/components/Flashcard.js

# Dictionary component
nano src/components/Dictionary.js

# Quiz component
nano src/components/Quiz.js

# StudyPlan component
nano src/components/StudyPlan.js

# ExcelManager component
nano src/components/ExcelManager.js
```
Copy nội dung tương ứng cho từng component.

**Lưu ý:** 
- Tất cả đều là file **JavaScript/JSX** (React components)
- Nằm trong thư mục **src/components/**
- Có thể mở bằng `code src/components/TênFile.js`

**10. File server/index.js:**
```bash
# Mở file server Node.js
nano server/index.js

# Hoặc
code server/index.js
```
Copy nội dung Node.js server.

**Lưu ý:** Đây là file **JavaScript** cho Node.js backend server

**11. File server/env.example:**
```bash
# Mở file environment template
nano server/env.example

# Hoặc
code server/env.example
```
Copy nội dung environment template.

**Lưu ý:** Đây là file **Text** template cho environment variables

### Bước 5: Chạy Ứng Dụng

#### Tóm tắt các loại file đã tạo:

**📁 Thư mục gốc (chinese-learning-app/):**
- `package.json` - Cấu hình npm cho frontend (JSON)
- `README.md` - Hướng dẫn (Markdown)

**📁 Thư mục public/:**
- `index.html` - File HTML chính (HTML)
- `manifest.json` - Cấu hình PWA (JSON)

**📁 Thư mục src/:**
- `index.js` - Entry point React (JavaScript)
- `index.css` - CSS global dark theme (CSS)
- `App.js` - Component chính (JavaScript/JSX)
- `App.css` - CSS cho App (CSS)

**📁 Thư mục src/components/:**
- `Navigation.js` - Component navigation (JavaScript/JSX)
- `Home.js` - Component trang chủ (JavaScript/JSX)
- `Room.js` - Component phòng chat (JavaScript/JSX)
- `Flashcard.js` - Component flashcard (JavaScript/JSX)
- `Dictionary.js` - Component tra từ (JavaScript/JSX)
- `Quiz.js` - Component quiz (JavaScript/JSX)
- `StudyPlan.js` - Component kế hoạch học (JavaScript/JSX)
- `ExcelManager.js` - Component quản lý Excel (JavaScript/JSX)

**📁 Thư mục server/:**
- `package.json` - Cấu hình npm cho backend (JSON)
- `index.js` - Server Node.js (JavaScript)
- `env.example` - Template environment (Text)

#### Development Mode (Khuyến nghị)
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend  
npm start
```

#### Production Mode
```bash
# Build frontend
npm run build

# Start server
cd server
npm start
```

### Bước 6: Kiểm tra ứng dụng

#### Kiểm tra server:
```bash
# Kiểm tra server có chạy không
curl http://localhost:5000/api/health
```

#### Kiểm tra frontend:
- Mở browser: http://localhost:3000
- Nhập tên để đăng nhập
- Kiểm tra các tính năng

#### Kiểm tra logs:
```bash
# Xem logs server
cd server
tail -f logs/app.log

# Xem logs frontend (nếu có)
tail -f logs/react.log
```

### Bước 7: Truy Cập Ứng Dụng

Sau khi chạy thành công:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

## 📁 Cấu Trúc Dự Án

```
chinese-learning-app/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   ├── Home.js
│   │   ├── Room.js
│   │   ├── Flashcard.js
│   │   ├── Dictionary.js
│   │   ├── Quiz.js
│   │   ├── StudyPlan.js
│   │   └── ExcelManager.js
│   ├── services/
│   │   ├── grokAI.js
│   │   └── socketService.js
│   ├── utils/
│   │   └── excelReader.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── server/
│   ├── index.js
│   ├── package.json
│   └── .env
├── package.json
└── README.md
```

## 🔧 Cấu Hình AI Grok (Tùy chọn)

### 1. Đăng Ký Grok API
- Truy cập [Grok AI](https://grok.ai)
- Tạo tài khoản và lấy API key
- Cấu hình trong file `.env`

### 2. Nếu chưa có Grok API
Ứng dụng vẫn hoạt động bình thường với AI simulation. Bạn có thể:
- Sử dụng tính năng tạo câu mẫu (simulated)
- Phân loại từ vựng tự động
- Đề xuất học tập cơ bản

### 2. Tích Hợp AI Services

Tạo file `src/services/grokAI.js`:
```javascript
import axios from 'axios';

const GROK_API_URL = process.env.REACT_APP_GROK_API_URL || 'http://localhost:5000/api/grok';
const GROK_API_KEY = process.env.REACT_APP_GROK_API_KEY;

export const grokAI = {
  // Tạo câu ví dụ
  generateSentence: async (word) => {
    try {
      const response = await axios.post(`${GROK_API_URL}/generate-sentence`, {
        word: word,
        apiKey: GROK_API_KEY
      });
      return response.data;
    } catch (error) {
      console.error('Error generating sentence:', error);
      throw error;
    }
  },

  // Phân loại từ vựng
  categorizeWords: async (words) => {
    try {
      const response = await axios.post(`${GROK_API_URL}/categorize`, {
        words: words,
        apiKey: GROK_API_KEY
      });
      return response.data;
    } catch (error) {
      console.error('Error categorizing words:', error);
      throw error;
    }
  },

  // Đề xuất lộ trình học
  suggestStudyPlan: async (userData) => {
    try {
      const response = await axios.post(`${GROK_API_URL}/study-plan`, {
        userData: userData,
        apiKey: GROK_API_KEY
      });
      return response.data;
    } catch (error) {
      console.error('Error suggesting study plan:', error);
      throw error;
    }
  }
};
```

## 📊 Sử Dụng File Excel

### Cấu Trúc File Excel
File Excel cần có cấu trúc như sau:

| STT | Dịch nghĩa | Chữ viết | Phiên âm | Note |
|-----|------------|----------|----------|------|
| 1   | số một     | 一       | yi1      | số đếm |
| 2   | bạn        | 你       | ni3      | xưng hô |
| 3   | tốt        | 好       | hao3     | tính từ |

### Upload File Excel
1. Click vào nút "Excel" trên navigation
2. Chọn file Excel của bạn
3. Hệ thống sẽ tự động phân loại từ vựng
4. Dữ liệu sẽ được đồng bộ cho tất cả người dùng

### Tạo File Excel Mẫu

#### Tạo file Excel mẫu:
```bash
# Tạo thư mục data
mkdir data

# Tạo file Excel mẫu
touch data/vocabulary_template.xlsx
```

#### Cấu trúc file Excel mẫu:
| STT | Dịch nghĩa | Chữ viết | Phiên âm | Note |
|-----|------------|----------|----------|------|
| 1   | số một     | 一       | yi1      | số đếm |
| 2   | bạn        | 你       | ni3      | xưng hô |
| 3   | tốt        | 好       | hao3     | tính từ |
| 4   | cảm ơn     | 谢谢     | xie4xie  | lịch sự |
| 5   | nước       | 水       | shui3    | đồ uống |

#### Hoặc tải template từ ứng dụng:
1. Mở ứng dụng: http://localhost:3000
2. Click nút "Excel" trên navigation
3. Click "Tải template mẫu"
4. File sẽ được download về máy

## 🌐 Triển Khai

### Local Development
```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
npm start
```

### Production Deployment

#### Heroku
```bash
# Cài đặt Heroku CLI
heroku create your-app-name
git push heroku main
```

#### Vercel
```bash
# Cài đặt Vercel CLI
vercel
```

#### Docker
```bash
# Build image
docker build -t chinese-learning-app .

# Run container
docker run -p 3000:3000 -p 5000:5000 chinese-learning-app
```

## 🔒 Bảo Mật

### Environment Variables
- Không commit file `.env` vào git
- Sử dụng `.env.example` làm template
- Bảo vệ API keys

### CORS Configuration
```javascript
// server/index.js
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

## 📱 PWA Features

### Manifest Configuration
```json
{
  "name": "Học Tiếng Trung",
  "short_name": "Chinese Learning",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#667eea",
  "theme_color": "#667eea"
}
```

### Service Worker
- Offline support
- Cache management
- Background sync

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests
```bash
npm run test:e2e
```

## 📈 Monitoring

### Performance
- React DevTools
- Lighthouse audits
- Web Vitals monitoring

### Error Tracking
- Sentry integration
- Error boundaries
- Logging system

## 🎯 Hướng Dẫn Sử Dụng Nhanh

### 1. Khởi động ứng dụng:
```bash
# Terminal 1
cd server && npm run dev

# Terminal 2  
npm start
```

### 2. Truy cập ứng dụng:
- Mở browser: http://localhost:3000
- Nhập tên để đăng nhập
- Bắt đầu sử dụng các tính năng

### 3. Upload Excel:
- Click nút "Excel" trên navigation
- Chọn file Excel của bạn
- Hệ thống tự động xử lý dữ liệu

### 4. Tạo phòng học:
- Trên trang chủ, click "Tạo phòng mới"
- Nhập tên phòng và tạo
- Chia sẻ link phòng cho bạn bè

### 5. Sử dụng các tính năng:
- **Flashcard:** Học từ vựng với thẻ lật
- **Tra từ:** Tìm kiếm và xem chi tiết
- **Quiz:** Kiểm tra kiến thức
- **Kế hoạch học:** Tạo lộ trình cá nhân

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📄 License

MIT License - xem file LICENSE để biết thêm chi tiết.

## 📞 Support

- Email: support@chinese-learning-app.com
- GitHub Issues: [Report Bug](https://github.com/your-repo/issues)
- Documentation: [Wiki](https://github.com/your-repo/wiki)

## 🔄 Updates

### Version 1.0.0
- ✅ Real-time collaboration với Socket.IO
- ✅ AI Grok integration (có thể dùng simulated)
- ✅ Excel file support với upload/processing
- ✅ PWA features với dark theme
- ✅ Mobile responsive design
- ✅ Modern UI với animations
- ✅ Complete CRUD operations
- ✅ User authentication system

### Roadmap
- [ ] Voice recognition
- [ ] Advanced AI features
- [ ] Multi-language support
- [ ] Offline mode
- [ ] Analytics dashboard

## 🔧 Troubleshooting

### Lỗi thường gặp:

#### 1. Port đã được sử dụng:
```bash
# Kiểm tra process đang chạy trên port
lsof -i :3000
lsof -i :5000

# Kill process nếu cần
kill -9 <PID>
```

#### 2. Module not found:
```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install

# Server
cd server
rm -rf node_modules package-lock.json
npm install
```

#### 3. Socket.IO connection failed:
- Kiểm tra server có chạy không: http://localhost:5000/api/health
- Đảm bảo CORS được cấu hình đúng
- Kiểm tra firewall settings

#### 4. Excel upload không hoạt động:
- Đảm bảo file có định dạng .xlsx hoặc .xls
- Kiểm tra cấu trúc file có đúng không
- Xem console log để debug

#### 5. Dark theme không hiển thị:
- Clear browser cache
- Kiểm tra CSS files đã được load
- Restart development server 