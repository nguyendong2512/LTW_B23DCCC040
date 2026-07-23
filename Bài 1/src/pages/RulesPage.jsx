import React from 'react';
import ReactConceptCard from '../components/ReactConceptCard';
import { Layers, Send, Database, RefreshCw, Compass, CheckCircle } from 'lucide-react';

export default function RulesPage() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.75rem', background: 'linear-gradient(135deg, #6366f1, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Hướng Dẫn & Giải Thích Chi Tiết 5 Kiến Thức React
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
          Ứng dụng Trò Chơi Đoán Số (Bài 1) được xây dựng dựa trên đúng 5 khái niệm nền tảng quan trọng nhất trong React. Dưới đây là bảng tra cứu & ứng dụng thực tế trong dự án:
        </p>
      </div>

      {/* Grid các khái niệm */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '1.5rem' }}>
        
        {/* 1. COMPONENT */}
        <ReactConceptCard
          icon={Layers}
          title="1. Component (Thành Phần Giao Diện)"
          tag="Component"
          tagClass="tag-component"
          description="Component giúp chia nhỏ UI thành các khối độc lập, có thể tái sử dụng. Trong trò chơi đoán số, ứng dụng được chia thành nhiều Component nhỏ như Navbar, GameCard, AttemptBadge, GuessForm, FeedbackAlert, GuessHistory."
          codeSnippet={`// Component con hiển thị 10 tim lượt chơi
function AttemptBadge({ remainingAttempts }) {
  return <div>Lượt còn lại: {remainingAttempts}</div>;
}`}
        />

        {/* 2. PROPS */}
        <ReactConceptCard
          icon={Send}
          title="2. Props (Truyền Dữ Liệu)"
          tag="Props"
          tagClass="tag-props"
          description="Props (Properties) là cơ chế truyền dữ liệu và hàm xử lý (callback) từ Component cha xuống Component con. Dữ liệu Props là 'Chỉ Đọc' (Read-Only) trong Component con."
          codeSnippet={`// Cha (GamePage) truyền Props xuống Con (AttemptBadge & GuessForm)
<AttemptBadge totalAttempts={10} remainingAttempts={remainingAttempts} />
<GuessForm onGuess={handleGuess} disabled={gameState !== 'PLAYING'} />`}
        />

        {/* 3. STATE */}
        <ReactConceptCard
          icon={Database}
          title="3. State (Trạng Thái Động)"
          tag="State"
          tagClass="tag-state"
          description="State quản lý dữ liệu có thể thay đổi theo thời gian (khi người chơi nhập số, đoán sai hoặc thắng). Khi State thay đổi thông qua hàm setter (VD: setRemainingAttempts), React sẽ tự động Render lại giao diện."
          codeSnippet={`// Quản lý số lượt còn lại & danh sách lịch sử đoán
const [remainingAttempts, setRemainingAttempts] = useState(10);
const [history, setHistory] = useState([]);
const [gameState, setGameState] = useState('PLAYING');`}
        />

        {/* 4. LIFECYCLE */}
        <ReactConceptCard
          icon={RefreshCw}
          title="4. LifeCycle (Vòng Đời Với useEffect)"
          tag="LifeCycle"
          tagClass="tag-lifecycle"
          description="Vòng đời Component gồm 3 giai đoạn: Mount (Khởi tạo), Update (Cập nhật) và Unmount (Hủy bỏ). Trong Functional Component, Hook useEffect đại diện cho các giai đoạn vòng đời này."
          codeSnippet={`// [Mount]: Chạy 1 lần khi mở app để sinh số ngẫu nhiên 1-100
useEffect(() => {
  initNewGame(); // Math.floor(Math.random() * 100) + 1
}, []);

// [Update]: Chạy mỗi khi gameState thay đổi (Thắng -> Bắn pháo hoa & Lưu LocalStorage)
useEffect(() => {
  if (gameState === 'WON') confetti();
}, [gameState]);`}
        />

      </div>

      {/* Full width concept for Route */}
      <div style={{ marginTop: '1.5rem' }}>
        <ReactConceptCard
          icon={Compass}
          title="5. Route (Điều Hướng Đa Trang Trong React)"
          tag="Route"
          tagClass="tag-route"
          description="React Router (react-router-dom) giúp xây dựng Single Page Application (SPA) với nhiều trang riêng biệt mà KHÔNG cần tải lại trình duyệt. Trò chơi có 3 Route chính: Trang Trò Chơi (/), Trang Lý Thuyết (/rules) và Trang Lịch Sử (/history)."
          codeSnippet={`// Cấu hình Routing trong App.jsx
<BrowserRouter>
  <Navbar />
  <Routes>
    <Route path="/" element={<GamePage />} />
    <Route path="/rules" element={<RulesPage />} />
    <Route path="/history" element={<HistoryPage />} />
  </Routes>
</BrowserRouter>`}
        />
      </div>

      {/* Summary Checklist */}
      <div className="glass-card" style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#34d399', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle size={20} />
          Tóm Tắt Đáp Ứng Đề Bài 1
        </h3>
        <ul style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.7, paddingLeft: '1.2rem' }}>
          <li><strong>Sinh số ngẫu nhiên 1 - 100:</strong> Thực hiện bởi `Math.floor(Math.random() * 100) + 1` khi bắt đầu game.</li>
          <li><strong>10 lượt dự đoán:</strong> Đếm ngược từ 10 về 0, hiển thị thanh tim trực quan.</li>
          <li><strong>Phản hồi “Bạn đoán quá thấp!”:</strong> Khi số đoán nhỏ hơn số ngẫu nhiên.</li>
          <li><strong>Phản hồi “Bạn đoán quá cao!”:</strong> Khi số đoán lớn hơn số ngẫu nhiên.</li>
          <li><strong>Phản hồi “Chúc mừng! Bạn đã đoán đúng!”:</strong> Khi người chơi đoán trúng.</li>
          <li><strong>Phản hồi “Bạn đã hết lượt! Số đúng là [số ngẫu nhiên].”:</strong> Khi thua sau 10 lần đoán.</li>
        </ul>
      </div>
    </div>
  );
}
