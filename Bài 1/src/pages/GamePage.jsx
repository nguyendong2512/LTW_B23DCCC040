import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import AttemptBadge from '../components/AttemptBadge';
import FeedbackAlert from '../components/FeedbackAlert';
import GuessForm from '../components/GuessForm';
import GuessHistory from '../components/GuessHistory';
import { Dices, Sparkles, RefreshCw, Trophy } from 'lucide-react';

/**
 * 📚 KIẾN THỨC CỐT LÕI: STATE, LIFECYCLE & COMPONENT COMPOSITION
 * 
 * 1. STATE (useState): Quản lý dữ liệu động của game. Khi State thay đổi, React tự động Re-render lại UI.
 * 2. LIFECYCLE (useEffect):
 *    - Mount: Tạo số ngẫu nhiên ban đầu khi trang load lần đầu.
 *    - Update: Kiểm tra kết thúc game & bắn hiệu ứng mừng/thắng, lưu vào localStorage.
 */
export default function GamePage() {
  // ==========================================
  // 1. KHỞI TẠO STATE (STATE MANAGEMENT)
  // ==========================================
  
  // State lưu số ngẫu nhiên do hệ thống sinh ra (từ 1 đến 100)
  const [targetNumber, setTargetNumber] = useState(0);

  // State lưu số lượt còn lại (tối đa 10 lượt)
  const [remainingAttempts, setRemainingAttempts] = useState(10);

  // State lưu lịch sử các lần đoán của ván hiện tại [{ guess, type }]
  const [history, setHistory] = useState([]);

  // State lưu thông báo phản hồi hiện tại { message, type }
  const [feedback, setFeedback] = useState(null);

  // State lưu trạng thái game: 'PLAYING' (Đang chơi), 'WON' (Thắng), 'LOST' (Hết lượt/Thua)
  const [gameState, setGameState] = useState('PLAYING');

  // State lưu thống kê tổng quan
  const [stats, setStats] = useState({ totalPlayed: 0, wins: 0 });

  // ==========================================
  // 2. LIFECYCLE HOOK (useEffect)
  // ==========================================

  // [LIFECYCLE MOUNT]: Chạy duy nhất 1 lần khi Component xuất hiện trên màn hình
  useEffect(() => {
    initNewGame();

    // Tải thống kê từ localStorage
    const savedStats = localStorage.getItem('guess_game_stats');
    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (e) {
        console.error('Lỗi đọc stats:', e);
      }
    }
  }, []); // [] rỗng nghĩa là chỉ chạy khi MOUNT

  // [LIFECYCLE UPDATE]: Tự động lưu thống kê và phát hiệu ứng mừng khi người chơi THẮNG (WON)
  useEffect(() => {
    if (gameState === 'WON') {
      // Bắn pháo hoa hiệu ứng visual mừng thắng
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    if (gameState === 'WON' || gameState === 'LOST') {
      // Cập nhật thống kê vào localStorage
      setStats(prev => {
        const newStats = {
          totalPlayed: prev.totalPlayed + 1,
          wins: gameState === 'WON' ? prev.wins + 1 : prev.wins
        };
        localStorage.setItem('guess_game_stats', JSON.stringify(newStats));
        return newStats;
      });

      // Lưu kết quả trận đấu vào lịch sử đấu chung
      const pastGames = JSON.parse(localStorage.getItem('guess_game_history') || '[]');
      const gameRecord = {
        id: Date.now(),
        date: new Date().toLocaleString('vi-VN'),
        targetNumber,
        attemptsUsed: 10 - remainingAttempts,
        result: gameState === 'WON' ? 'THẮNG' : 'THUA',
        history
      };
      localStorage.setItem('guess_game_history', JSON.stringify([gameRecord, ...pastGames]));
    }
  }, [gameState]); // Chạy lại mỗi khi gameState THAY ĐỔI

  // ==========================================
  // 3. HÀM XỬ LÝ LOGIC TRÒ CHƠI
  // ==========================================

  // Hàm sinh số ngẫu nhiên 1 - 100 & reset game
  const initNewGame = () => {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    setTargetNumber(randomNum);
    setRemainingAttempts(10);
    setHistory([]);
    setFeedback(null);
    setGameState('PLAYING');
    console.log('🤖 [DEBUG] Số hệ thống vừa sinh ra là:', randomNum);
  };

  // Hàm xử lý lượt đoán từ người chơi (Callback truyền qua PROPS tới GuessForm)
  const handleGuess = (userGuess) => {
    if (gameState !== 'PLAYING' || remainingAttempts <= 0) return;

    const newAttemptsLeft = remainingAttempts - 1;
    setRemainingAttempts(newAttemptsLeft);

    let currentFeedback = null;

    // YÊU CẦU ĐỀ BÀI 1:
    // + Khi đoán nhỏ hơn: “Bạn đoán quá thấp!”
    // + Khi đoán lớn hơn: “Bạn đoán quá cao!”
    // + Khi đoán đúng: “Chúc mừng! Bạn đã đoán đúng!”
    // + Nếu hết 10 lần: “Bạn đã hết lượt! Số đúng là [số ngẫu nhiên].”

    if (userGuess === targetNumber) {
      currentFeedback = {
        message: 'Chúc mừng! Bạn đã đoán đúng!',
        type: 'CORRECT'
      };
      setGameState('WON');
    } else if (userGuess < targetNumber) {
      if (newAttemptsLeft === 0) {
        currentFeedback = {
          message: `Bạn đã hết lượt! Số đúng là ${targetNumber}.`,
          type: 'GAME_OVER'
        };
        setGameState('LOST');
      } else {
        currentFeedback = {
          message: 'Bạn đoán quá thấp!',
          type: 'TOO_LOW'
        };
      }
    } else if (userGuess > targetNumber) {
      if (newAttemptsLeft === 0) {
        currentFeedback = {
          message: `Bạn đã hết lượt! Số đúng là ${targetNumber}.`,
          type: 'GAME_OVER'
        };
        setGameState('LOST');
      } else {
        currentFeedback = {
          message: 'Bạn đoán quá cao!',
          type: 'TOO_HIGH'
        };
      }
    }

    setFeedback(currentFeedback);
    setHistory(prevHistory => [
      ...prevHistory,
      { guess: userGuess, type: currentFeedback.type }
    ]);
  };

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto', width: '100%' }}>
      {/* Visual Header Card */}
      <div className="glass-card" style={{ padding: '1.8rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          width: '120px',
          height: '120px',
          background: 'var(--accent-primary)',
          borderRadius: '50%',
          opacity: 0.15,
          filter: 'blur(30px)'
        }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Dices size={28} color="var(--accent-primary)" />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Đoán Số Ngẫu Nhiên</h2>
          </div>
          
          <button 
            onClick={initNewGame} 
            className="btn-secondary"
            title="Sinh số ngẫu nhiên mới"
          >
            <RefreshCw size={16} />
            <span>Chơi Lại</span>
          </button>
        </div>

        <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1.2rem' }}>
          Hệ thống đã tự động chọn một số bí mật trong khoảng từ <strong style={{ color: 'var(--accent-cyan)' }}>1 đến 100</strong>. Hãy dùng gợi ý để đoán đúng trong tối đa <strong>10 lượt</strong>!
        </p>

        {/* Dynamic Attempt Badge (Demonstrates PROPS passing) */}
        <AttemptBadge 
          totalAttempts={10} 
          remainingAttempts={remainingAttempts} 
        />

        {/* Feedback Banner (Displays high, low, correct, game over) */}
        <FeedbackAlert 
          feedback={feedback} 
          gameState={gameState} 
          targetNumber={targetNumber} 
        />

        {/* Input Form Component (Demonstrates PROPS & STATE) */}
        <GuessForm 
          onGuess={handleGuess}
          onReset={initNewGame}
          disabled={gameState !== 'PLAYING'}
          gameState={gameState}
        />

        {/* Guess History Component */}
        <GuessHistory history={history} />
      </div>

      {/* Mini Stats Banner */}
      <div className="glass-card" style={{
        marginTop: '1.5rem',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(15, 23, 42, 0.5)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          <Trophy size={18} color="var(--accent-amber)" />
          <span>Thống kê nhanh:</span>
        </div>
        <div style={{ display: 'flex', gap: '1.2rem', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 700 }}>
          <span>Tổng số ván: <strong style={{ color: 'var(--text-main)' }}>{stats.totalPlayed}</strong></span>
          <span>Số ván thắng: <strong style={{ color: 'var(--accent-emerald)' }}>{stats.wins}</strong></span>
        </div>
      </div>
    </div>
  );
}
