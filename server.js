const express = require('express');
const cors = require('cors');
const Parser = require('./Parser');

const app = express();

// Middleware
app.use(cors()); // Cho phép Server B gọi qua
app.use(express.json());

// Route kiểm tra server sống hay chết (Dùng để test)
app.get('/health', (req, res) => {
  res.json({ ok: true, message: "NLP Parser Server đang chạy!" });
});

// API chính để phân tích câu
app.post('/api/analyze', (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: "Vui lòng gửi 'message' dạng chuỗi." });
    }

    // Gọi bộ Parser Siêu Cấp
    const result = Parser.analyze(message);
    
    // Trả JSON về cho Server B
    res.json(result);
  } catch (err) {
    console.error("[Lỗi Parser]", err);
    res.status(500).json({ error: "Lỗi xử lý ngôn ngữ: " + err.message });
  }
});

// QUAN TRỌNG: Railway cấp PORT qua biến môi trường, không được hardcode 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`[Server] NLP Parser đang chạy trên cổng ${PORT}`);
});
