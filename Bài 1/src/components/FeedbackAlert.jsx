import React from 'react';
import { TrendingDown, TrendingUp, PartyPopper, AlertTriangle, HelpCircle } from 'lucide-react';

/**
 * 📚 KIẾN THỨC CỐT LÕI: COMPONENT & PROPS
 * - FeedbackAlert nhận các thuộc tính (PROPS): `feedback`, `gameState`, `targetNumber`.
 * - Tự động định dạng kiểu thông báo: Quá cao, Quá thấp, Đoán đúng hoặc Hết lượt.
 */
export default function FeedbackAlert({ feedback, gameState, targetNumber }) {
  if (!feedback && gameState === 'PLAYING') {
    return (
      <div style={{
        background: 'rgba(255, 255, 255, 0.03)',
        border: '1px dashed var(--border-color)',
        borderRadius: '14px',
        padding: '1rem',
        textAlign: 'center',
        color: 'var(--text-muted)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        fontSize: '0.95rem'
      }}>
        <HelpCircle size={20} color="var(--accent-cyan)" />
        <span>Hãy nhập một số từ <strong>1 đến 100</strong> và bấm "Đoán Số"</span>
      </div>
    );
  }

  // Cấu hình hiển thị theo từng trường hợp đề bài
  let alertStyle = {
    bg: 'rgba(99, 102, 241, 0.15)',
    border: 'rgba(99, 102, 241, 0.4)',
    color: '#818cf8',
    icon: <HelpCircle size={24} />
  };

  if (feedback?.type === 'TOO_LOW') {
    alertStyle = {
      bg: 'rgba(245, 158, 11, 0.15)',
      border: 'rgba(245, 158, 11, 0.4)',
      color: '#fbbf24',
      icon: <TrendingDown size={28} />
    };
  } else if (feedback?.type === 'TOO_HIGH') {
    alertStyle = {
      bg: 'rgba(244, 63, 94, 0.15)',
      border: 'rgba(244, 63, 94, 0.4)',
      color: '#f43f5e',
      icon: <TrendingUp size={28} />
    };
  } else if (gameState === 'WON' || feedback?.type === 'CORRECT') {
    alertStyle = {
      bg: 'rgba(16, 185, 129, 0.2)',
      border: 'rgba(16, 185, 129, 0.5)',
      color: '#34d399',
      icon: <PartyPopper size={28} style={{ animation: 'bounce 1s infinite' }} />
    };
  } else if (gameState === 'LOST' || feedback?.type === 'GAME_OVER') {
    alertStyle = {
      bg: 'rgba(239, 68, 68, 0.2)',
      border: 'rgba(239, 68, 68, 0.5)',
      color: '#f87171',
      icon: <AlertTriangle size={28} />
    };
  }

  return (
    <div 
      className="animate-pop"
      style={{
        background: alertStyle.bg,
        border: `1.5px solid ${alertStyle.border}`,
        borderRadius: '16px',
        padding: '1.2rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        color: alertStyle.color,
        boxShadow: `0 4px 20px ${alertStyle.bg}`,
        margin: '1.2rem 0'
      }}
    >
      <div style={{ flexShrink: 0 }}>
        {alertStyle.icon}
      </div>
      <div style={{ flexGrow: 1 }}>
        <p style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0, lineHeight: 1.4 }}>
          {feedback?.message}
        </p>
        {(gameState === 'WON' || gameState === 'LOST') && (
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.3rem' }}>
            {gameState === 'WON' ? '🎉 Tuyệt vời! Bạn có tư duy toán học và may mắn rất tốt!' : '💪 Đừng nản lòng, hãy thử lại ván mới nào!'}
          </p>
        )}
      </div>
    </div>
  );
}
