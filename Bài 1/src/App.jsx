import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import GamePage from './pages/GamePage';
import RulesPage from './pages/RulesPage';
import HistoryPage from './pages/HistoryPage';

/**
 * 📚 KIẾN THỨC CỐT LÕI: ROUTE & APP COMPONENT
 * - App Component lồng toàn bộ ứng dụng trong `BrowserRouter`.
 * - Định nghĩa các đường dẫn (Route): `/` (Trò chơi), `/rules` (Lý thuyết), `/history` (Lịch sử).
 */
export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Thanh Điều Hướng (Navbar) hiển thị trên mọi trang */}
        <Navbar />

        {/* Nội dung thay đổi động tùy theo Route đang active */}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<GamePage />} />
            <Route path="/rules" element={<RulesPage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </main>

        {/* Footer ghi nhận thông tin bài tập */}
        <footer style={{
          marginTop: '3rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--border-color)',
          textAlign: 'center',
          color: 'var(--text-dim)',
          fontSize: '0.85rem'
        }}>
          <p>Trò Chơi Đoán Số (1 - 100)</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
