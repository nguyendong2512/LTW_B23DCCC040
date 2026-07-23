import React from 'react';
import { Heart, HeartOff } from 'lucide-react';

/**
 * 📚 KIẾN THỨC CỐT LÕI: COMPONENT & PROPS
 * - Component con nhận `totalAttempts` và `remainingAttempts` qua PROPS từ Component cha (GameCard).
 * - Render động danh sách 10 biểu tượng tim đại diện cho số lượt còn lại.
 */
export default function AttemptBadge({ totalAttempts = 10, remainingAttempts = 10 }) {
  const attemptsArray = Array.from({ length: totalAttempts }, (_, index) => index);
  
  // Tính tỷ lệ % lượt còn lại để tạo màu sắc cảnh báo động
  const percentage = (remainingAttempts / totalAttempts) * 100;
  let statusColor = '#10b981'; // Green
  if (percentage <= 30) {
    statusColor = '#f43f5e'; // Red (Cảnh báo nguy hiểm)
  } else if (percentage <= 60) {
    statusColor = '#f59e0b'; // Amber (Cảnh báo vừa)
  }

  return (
    <div style={{ margin: '1.2rem 0' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '0.6rem',
        fontSize: '0.9rem',
        fontWeight: 600
      }}>
        <span style={{ color: 'var(--text-muted)' }}>Lượt đoán còn lại:</span>
        <span style={{ 
          color: statusColor, 
          fontFamily: 'var(--font-mono)',
          fontSize: '1.1rem',
          fontWeight: 800,
          background: `${statusColor}18`,
          padding: '0.2rem 0.6rem',
          borderRadius: '8px',
          border: `1px solid ${statusColor}40`
        }}>
          {remainingAttempts} / {totalAttempts}
        </span>
      </div>

      {/* Grid biểu tượng 10 lượt */}
      <div style={{
        display: 'flex',
        gap: '0.4rem',
        justifyContent: 'center',
        flexWrap: 'wrap',
        background: 'rgba(15, 23, 42, 0.4)',
        padding: '0.75rem',
        borderRadius: '12px',
        border: '1px solid var(--border-color)'
      }}>
        {attemptsArray.map((index) => {
          const isRemaining = index < remainingAttempts;
          return (
            <div
              key={index}
              title={`Lượt thứ ${index + 1}`}
              style={{
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transform: isRemaining ? 'scale(1)' : 'scale(0.85)',
                opacity: isRemaining ? 1 : 0.35,
                color: isRemaining ? statusColor : '#475569'
              }}
            >
              {isRemaining ? (
                <Heart fill={statusColor} size={22} style={{ filter: `drop-shadow(0 0 6px ${statusColor}80)` }} />
              ) : (
                <HeartOff size={22} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
