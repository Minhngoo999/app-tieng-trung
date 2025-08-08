# 🔄 FLOW MAP - Ứng Dụng Học Tiếng Trung

## 📊 Tổng Quan Flow

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   USER LOGIN    │───▶│   MAIN APP      │───▶│   EXIT/LOGOUT   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │
         ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│  EXCEL UPLOAD   │    │   NAVIGATION    │
└─────────────────┘    └─────────────────┘
```

## 🚀 Chi Tiết Flow

### 1. **KHỞI ĐỘNG & ĐĂNG NHẬP**
```
┌─────────────┐
│   START     │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  LOGIN      │◄─── Nhập tên user
│  SCREEN     │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  MAIN APP   │◄─── Chuyển đến app chính
│  LOADING    │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  NAVIGATION │◄─── Menu chính
│  BAR        │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  HOME PAGE  │◄─── Trang chủ
└─────────────┘
```

### 2. **QUẢN LÝ DỮ LIỆU EXCEL**
```
┌─────────────┐
│  EXCEL      │◄─── Click "Excel" button
│  MANAGER    │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  UPLOAD     │◄─── Chọn file Excel
│  FILE       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  PROCESS    │◄─── Server xử lý file
│  EXCEL      │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  CONVERT    │◄─── Chuyển đổi dữ liệu
│  DATA       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  CATEGORIZE │◄─── Tự động phân loại
│  WORDS      │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  UPDATE     │◄─── Cập nhật toàn bộ app
│  APP DATA   │
└─────────────┘
```

### 3. **FLASHCARD FLOW**
```
┌─────────────┐
│  FLASHCARD  │◄─── Click "Flashcard"
│  PAGE       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SELECT     │◄─── Chọn chủ đề
│  CATEGORY   │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  LOAD       │◄─── Tải từ vựng theo chủ đề
│  WORDS      │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SHOW CARD  │◄─── Hiển thị flashcard
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  FLIP CARD  │◄─── Click để lật thẻ
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  NAVIGATE   │◄─── Next/Previous
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  RESET      │◄─── Reset về đầu
└─────────────┘
```

### 4. **DICTIONARY FLOW**
```
┌─────────────┐
│  DICTIONARY │◄─── Click "Tra từ"
│  PAGE       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SEARCH     │◄─── Nhập từ tìm kiếm
│  INPUT      │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  FILTER     │◄─── Lọc kết quả
│  RESULTS    │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SELECT     │◄─── Chọn từ vựng
│  WORD       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SHOW       │◄─── Hiển thị chi tiết
│  DETAILS    │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  AI         │◄─── Click "Tạo câu mẫu"
│  SENTENCE   │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  GENERATE   │◄─── AI tạo câu
│  EXAMPLE    │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  COPY       │◄─── Copy câu mẫu
│  SENTENCE   │
└─────────────┘
```

### 5. **QUIZ FLOW**
```
┌─────────────┐
│  QUIZ       │◄─── Click "Kiểm tra"
│  PAGE       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SELECT     │◄─── Chọn chủ đề
│  CATEGORY   │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  GENERATE   │◄─── Tạo câu hỏi
│  QUESTIONS  │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  START      │◄─── Bắt đầu trò chơi
│  GAME       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SHOW       │◄─── Hiển thị câu hỏi
│  QUESTION   │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SELECT     │◄─── Chọn đáp án
│  ANSWER     │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  CHECK      │◄─── Kiểm tra đúng/sai
│  ANSWER     │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SHOW       │◄─── Hiển thị kết quả
│  FEEDBACK   │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  NEXT       │◄─── Câu hỏi tiếp theo
│  QUESTION   │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  END GAME   │◄─── Kết thúc trò chơi
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SHOW       │◄─── Hiển thị kết quả cuối
│  RESULTS    │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  PLAY       │◄─── Chơi lại
│  AGAIN      │
└─────────────┘
```

### 6. **STUDY PLAN FLOW**
```
┌─────────────┐
│  STUDY      │◄─── Click "Kế hoạch học"
│  PLAN       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SELECT     │◄─── Chọn chủ đề học
│  CATEGORIES │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SET        │◄─── Cài đặt tham số
│  PARAMETERS │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  GENERATE   │◄─── Tạo kế hoạch
│  PLAN       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SHOW       │◄─── Hiển thị kế hoạch
│  PLAN       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  TRACK      │◄─── Theo dõi tiến độ
│  PROGRESS   │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  MARK       │◄─── Đánh dấu hoàn thành
│  COMPLETE   │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  AI         │◄─── Đề xuất từ AI
│  RECOMMEND  │
└─────────────┘
```

### 7. **ROOM CHAT FLOW**
```
┌─────────────┐
│  HOME       │◄─── Trang chủ
│  PAGE       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  CREATE     │◄─── Tạo phòng mới
│  ROOM       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  JOIN       │◄─── Tham gia phòng
│  ROOM       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  ROOM       │◄─── Vào phòng chat
│  CHAT       │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  SEND       │◄─── Gửi tin nhắn
│  MESSAGE    │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  RECEIVE    │◄─── Nhận tin nhắn
│  MESSAGE    │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│  LEAVE      │◄─── Rời phòng
│  ROOM       │
└─────────────┘
```

## 🔄 REAL-TIME FLOW

### **Socket.IO Events**
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  CLIENT     │◄──▶│  SERVER     │◄──▶│  CLIENT     │
│  A          │    │             │    │  B          │
└─────────────┘    └─────────────┘    └─────────────┘

Events:
├── join-room
├── leave-room  
├── send-message
├── new-message
├── user-joined
├── user-left
├── start-quiz
├── submit-answer
├── flashcard-flip
└── data-updated
```

## 📱 RESPONSIVE FLOW

### **Desktop vs Mobile**
```
┌─────────────┐    ┌─────────────┐
│  DESKTOP    │    │  MOBILE     │
│  LAYOUT     │    │  LAYOUT     │
├─────────────┤    ├─────────────┤
│  Sidebar    │    │  Bottom Nav │
│  Navigation │    │  Navigation │
├─────────────┤    ├─────────────┤
│  Main       │    │  Full       │
│  Content    │    │  Screen     │
├─────────────┤    ├─────────────┤
│  Chat       │    │  Swipe      │
│  Panel      │    │  Panels     │
└─────────────┘    └─────────────┘
```

## 🔄 DATA FLOW

### **Excel → Server → Client**
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  EXCEL      │───▶│  SERVER     │───▶│  CLIENT     │
│  FILE       │    │  PROCESS    │    │  DISPLAY    │
└─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │
       ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  UPLOAD     │    │  CONVERT    │    │  UPDATE     │
│  VIA FORM   │    │  TO JSON    │    │  UI         │
└─────────────┘    └─────────────┘    └─────────────┘
```

## 🎯 USER JOURNEY MAP

### **New User Journey**
```
1. Login → 2. Upload Excel → 3. Explore Features → 4. Join Room → 5. Start Learning
```

### **Returning User Journey**
```
1. Login → 2. Check Progress → 3. Continue Learning → 4. Join Friends → 5. Practice
```

### **Group Learning Journey**
```
1. Create Room → 2. Invite Friends → 3. Start Quiz → 4. Practice Together → 5. Track Progress
```

## ⚡ PERFORMANCE FLOW

### **Loading Sequence**
```
1. App Load → 2. Socket Connect → 3. Data Fetch → 4. UI Render → 5. Ready
```

### **Real-time Updates**
```
1. Event Trigger → 2. Socket Emit → 3. Server Process → 4. Broadcast → 5. UI Update
```

---

## 📋 FLOW SUMMARY

### **Core Flows:**
- ✅ **Authentication Flow** (Login/Logout)
- ✅ **Data Management Flow** (Excel Upload/Processing)
- ✅ **Learning Flow** (Flashcard/Dictionary/Quiz)
- ✅ **Collaboration Flow** (Room Chat/Group Quiz)
- ✅ **Planning Flow** (Study Plan/AI Recommendations)

### **Technical Flows:**
- ✅ **Real-time Communication** (Socket.IO)
- ✅ **Data Synchronization** (Server ↔ Client)
- ✅ **Responsive Design** (Desktop ↔ Mobile)
- ✅ **Progressive Web App** (Install/Offline)

### **User Experience Flows:**
- ✅ **Onboarding** (First-time users)
- ✅ **Daily Usage** (Returning users)
- ✅ **Group Learning** (Multi-user scenarios)
- ✅ **Progress Tracking** (Learning analytics) 