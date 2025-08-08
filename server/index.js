const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const multer = require('multer');
const XLSX = require('xlsx');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../build')));

// Cấu hình multer cho upload file
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Lưu trữ dữ liệu trong memory (có thể thay bằng database)
let vocabularyData = [];
let categories = {};
let rooms = new Map(); // Lưu trữ các phòng học
let userSessions = new Map(); // Lưu trữ session của user

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server đang hoạt động' });
});

// Upload file Excel
app.post('/api/upload-excel', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Không có file được upload' });
    }

    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    // Chuyển đổi dữ liệu Excel
    const { vocabularyData: newData, categories: newCategories } = convertExcelToVocabulary(jsonData);
    
    vocabularyData = newData;
    categories = newCategories;

    // Thông báo cho tất cả client về việc cập nhật dữ liệu
    io.emit('data-updated', { vocabularyData, categories });

    res.json({ 
      success: true, 
      message: `Đã tải ${vocabularyData.length} từ vựng`,
      count: vocabularyData.length 
    });
  } catch (error) {
    console.error('Lỗi khi xử lý file Excel:', error);
    res.status(500).json({ error: 'Lỗi khi xử lý file Excel' });
  }
});

// Lấy dữ liệu từ vựng
app.get('/api/vocabulary', (req, res) => {
  res.json({ vocabularyData, categories });
});

// Tạo phòng học mới
app.post('/api/rooms', (req, res) => {
  const { roomName, hostName } = req.body;
  const roomId = uuidv4();
  
  const room = {
    id: roomId,
    name: roomName,
    host: hostName,
    users: [hostName],
    messages: [],
    quizState: null,
    createdAt: new Date()
  };
  
  rooms.set(roomId, room);
  res.json({ roomId, room });
});

// Lấy danh sách phòng
app.get('/api/rooms', (req, res) => {
  const roomList = Array.from(rooms.values()).map(room => ({
    id: room.id,
    name: room.name,
    host: room.host,
    userCount: room.users.length,
    createdAt: room.createdAt
  }));
  res.json(roomList);
});

// Socket.IO Events
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Join room
  socket.on('join-room', (data) => {
    const { roomId, userName } = data;
    const room = rooms.get(roomId);
    
    if (room) {
      socket.join(roomId);
      if (!room.users.includes(userName)) {
        room.users.push(userName);
      }
      
      // Thông báo cho tất cả trong phòng
      io.to(roomId).emit('user-joined', { userName, userCount: room.users.length });
      socket.emit('room-joined', { room, vocabularyData, categories });
    }
  });

  // Leave room
  socket.on('leave-room', (data) => {
    const { roomId, userName } = data;
    const room = rooms.get(roomId);
    
    if (room) {
      room.users = room.users.filter(user => user !== userName);
      socket.leave(roomId);
      
      if (room.users.length === 0) {
        rooms.delete(roomId);
      } else {
        io.to(roomId).emit('user-left', { userName, userCount: room.users.length });
      }
    }
  });

  // Chat message
  socket.on('send-message', (data) => {
    const { roomId, userName, message, type = 'text' } = data;
    const room = rooms.get(roomId);
    
    if (room) {
      const messageObj = {
        id: uuidv4(),
        userName,
        message,
        type,
        timestamp: new Date()
      };
      
      room.messages.push(messageObj);
      io.to(roomId).emit('new-message', messageObj);
    }
  });

  // Quiz events
  socket.on('start-quiz', (data) => {
    const { roomId, quizData } = data;
    const room = rooms.get(roomId);
    
    if (room) {
      room.quizState = {
        ...quizData,
        status: 'active',
        currentQuestion: 0,
        answers: []
      };
      io.to(roomId).emit('quiz-started', room.quizState);
    }
  });

  socket.on('submit-answer', (data) => {
    const { roomId, userName, answer } = data;
    const room = rooms.get(roomId);
    
    if (room && room.quizState) {
      room.quizState.answers.push({ userName, answer });
      io.to(roomId).emit('answer-submitted', { userName, answer });
      
      // Kiểm tra nếu tất cả đã trả lời
      if (room.quizState.answers.length === room.users.length) {
        io.to(roomId).emit('all-answers-received', room.quizState.answers);
      }
    }
  });

  // Flashcard events
  socket.on('flashcard-flip', (data) => {
    const { roomId, cardIndex, isFlipped } = data;
    io.to(roomId).emit('flashcard-flipped', { cardIndex, isFlipped });
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Hàm chuyển đổi Excel
function convertExcelToVocabulary(excelData) {
  const vocabularyData = [];
  const categories = {};
  
  // Bỏ qua hàng đầu tiên (header)
  for (let i = 1; i < excelData.length; i++) {
    const row = excelData[i];
    
    // Cấu trúc: STT, Dịch nghĩa, Chữ viết, Phiên âm, Note
    if (row.length >= 4) {
      const word = {
        id: i,
        stt: row[0] || i,
        vietnamese: row[1] || '', // Dịch nghĩa
        chinese: row[2] || '', // Chữ viết
        pinyin: row[3] || '', // Phiên âm
        note: row[4] || '', // Note
        category: 'chưa phân loại'
      };
      
      // Phân loại tự động
      word.category = autoCategorize(word);
      
      vocabularyData.push(word);
      
      if (!categories[word.category]) {
        categories[word.category] = [];
      }
      categories[word.category].push(word);
    }
  }
  
  return { vocabularyData, categories };
}

function autoCategorize(word) {
  const vietnamese = word.vietnamese.toLowerCase();
  const note = word.note.toLowerCase();
  
  // Phân loại dựa trên note hoặc nội dung
  if (note.includes('số') || /^\d+$/.test(word.vietnamese)) {
    return 'số đếm';
  }
  
  if (note.includes('lịch sự') || vietnamese.includes('cảm ơn') || vietnamese.includes('xin')) {
    return 'lịch sự';
  }
  
  if (note.includes('đồ uống') || vietnamese.includes('nước') || vietnamese.includes('trà')) {
    return 'đồ uống';
  }
  
  if (note.includes('học tập') || vietnamese.includes('học') || vietnamese.includes('bài')) {
    return 'học tập';
  }
  
  if (note.includes('xưng hô') || vietnamese.includes('bạn') || vietnamese.includes('tôi')) {
    return 'xưng hô';
  }
  
  if (note.includes('tính từ') || vietnamese.includes('tốt') || vietnamese.includes('đẹp')) {
    return 'tính từ';
  }
  
  if (note.includes('động từ') || vietnamese.includes('vào') || vietnamese.includes('ngồi')) {
    return 'động từ';
  }
  
  return 'khác';
}

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server đang chạy trên port ${PORT}`);
}); 