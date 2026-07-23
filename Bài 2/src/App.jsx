import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DashboardPage from './pages/DashboardPage';
import SubjectsPage from './pages/SubjectsPage';
import GoalsPage from './pages/GoalsPage';

// Default initial subjects according to requirement: Toán, Văn, Anh, Khoa học, Công nghệ
const DEFAULT_SUBJECTS = [
  { id: 'sub_1', name: 'Toán', color: '#3b82f6', description: 'Đại số, Hình học, Giải tích...' },
  { id: 'sub_2', name: 'Văn', color: '#ec4899', description: 'Ngữ văn, Tập làm văn, Tác phẩm văn học...' },
  { id: 'sub_3', name: 'Anh', color: '#8b5cf6', description: 'Tiếng Anh giao tiếp, Ngữ pháp, Từ vựng...' },
  { id: 'sub_4', name: 'Khoa học', color: '#10b981', description: 'Vật lý, Hóa học, Sinh học...' },
  { id: 'sub_5', name: 'Công nghệ', color: '#06b6d4', description: 'Lập trình Web, Tin học, Công nghệ thông tin...' }
];

export default function App() {
  // 1. STATE MANAGEMENT (Dữ liệu lưu LocalStorage)
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('study_subjects');
    return saved ? JSON.parse(saved) : DEFAULT_SUBJECTS;
  });

  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('study_sessions');
    if (saved) return JSON.parse(saved);

    // Initial mock sessions for demonstration
    const now = new Date();
    return [
      {
        id: 'sess_1',
        subjectId: 'sub_5',
        date: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 14, 0).toISOString().slice(0, 16),
        durationHours: 2.5,
        content: 'Học React Components, State và Props',
        notes: 'Đã hoàn thành bài tập Trò chơi đoán số'
      },
      {
        id: 'sess_2',
        subjectId: 'sub_1',
        date: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2, 9, 30).toISOString().slice(0, 16),
        durationHours: 2,
        content: 'Giải bài tập Đạo hàm và Tích phân',
        notes: 'Cần xem lại công thức đổi biến'
      }
    ];
  });

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('study_goals');
    return saved ? JSON.parse(saved) : {
      sub_1: 15, // 15h Toán / tháng
      sub_2: 10, // 10h Văn / tháng
      sub_3: 20, // 20h Anh / tháng
      sub_4: 12, // 12h Khoa học / tháng
      sub_5: 25  // 25h Công nghệ / tháng
    };
  });

  // 2. LIFECYCLE HOOKS (Lưu tự động vào LocalStorage)
  useEffect(() => {
    localStorage.setItem('study_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('study_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('study_goals', JSON.stringify(goals));
  }, [goals]);

  // 3. HANDLERS FOR SUBJECTS (CRUD)
  const handleSaveSubject = (subjectData) => {
    setSubjects(prev => {
      const exists = prev.some(s => s.id === subjectData.id);
      if (exists) {
        return prev.map(s => s.id === subjectData.id ? subjectData : s);
      }
      return [...prev, subjectData];
    });
  };

  const handleDeleteSubject = (subjectId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa môn học này? Tất cả lịch học liên quan sẽ bị xóa!')) {
      setSubjects(prev => prev.filter(s => s.id !== subjectId));
      setSessions(prev => prev.filter(s => s.subjectId !== subjectId));
    }
  };

  // 4. HANDLERS FOR SESSIONS (CRUD)
  const handleSaveSession = (sessionData) => {
    setSessions(prev => {
      const exists = prev.some(s => s.id === sessionData.id);
      if (exists) {
        return prev.map(s => s.id === sessionData.id ? sessionData : s);
      }
      return [sessionData, ...prev];
    });
  };

  const handleDeleteSession = (sessionId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa lịch học này?')) {
      setSessions(prev => prev.filter(s => s.id !== sessionId));
    }
  };

  // 5. HANDLER FOR GOALS
  const handleSaveGoals = (newGoals) => {
    setGoals(newGoals);
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route 
              path="/" 
              element={
                <DashboardPage
                  subjects={subjects}
                  sessions={sessions}
                  goals={goals}
                  onSaveSession={handleSaveSession}
                  onDeleteSession={handleDeleteSession}
                  onSaveSubject={handleSaveSubject}
                />
              } 
            />

            <Route 
              path="/subjects" 
              element={
                <SubjectsPage
                  subjects={subjects}
                  onSaveSubject={handleSaveSubject}
                  onDeleteSubject={handleDeleteSubject}
                />
              } 
            />

            <Route 
              path="/goals" 
              element={
                <GoalsPage
                  subjects={subjects}
                  sessions={sessions}
                  goals={goals}
                  onSaveGoals={handleSaveGoals}
                />
              } 
            />
          </Routes>
        </main>

        <footer style={{
          marginTop: '3rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--card-border)',
          textAlign: 'center',
          color: 'var(--text-dim)',
          fontSize: '0.85rem'
        }}>
          <p>Bài 2: Ứng Dụng Quản Lý Tiến Độ Học Tập & Mục Tiêu Hàng Tháng</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
