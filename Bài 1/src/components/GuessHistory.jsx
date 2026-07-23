import React from 'react';
import { History, ArrowUpRight, ArrowDownRight, CheckCircle2 } from 'lucide-react';

/**
 * 📚 KIẾN THỨC CỐT LÕI: COMPONENT & PROPS
 * - Receives `history` array from parent via PROPS.
 * - Map qua danh sách `history` để hiển thị từng lượt đoán cùng nhãn gợi ý.
 */
export default function GuessHistory({ history = [] }) {
  if (history.length === 0) {
    return null;
  }

  return (
    <div style={{ marginTop: '1.8rem' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        marginBottom: '0.75rem',
        color: 'var(--text-muted)',
        fontSize: '0.9rem',
        fontWeight: 600
      }}>
        <History size={18} />
        <span>Lịch sử các lần đoán ván này ({history.length} lần):</span>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        maxHeight: '220px',
        overflowY: 'auto',
        paddingRight: '0.2rem'
      }}>
        {history.map((item, index) => {
          let badgeColor = '#f59e0b';
          let badgeBg = 'rgba(245, 158, 11, 0.12)';
          let icon = <ArrowDownRight size={16} />;
          let statusText = 'Quá thấp';

          if (item.type === 'TOO_HIGH') {
            badgeColor = '#f43f5e';
            badgeBg = 'rgba(244, 63, 94, 0.12)';
            icon = <ArrowUpRight size={16} />;
            statusText = 'Quá cao';
          } else if (item.type === 'CORRECT') {
            badgeColor = '#10b981';
            badgeBg = 'rgba(16, 185, 129, 0.15)';
            icon = <CheckCircle2 size={16} />;
            statusText = 'Chính xác';
          }

          return (
            <div
              key={index}
              className="animate-pop"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 1rem',
                background: 'rgba(15, 23, 42, 0.5)',
                border: '1px solid var(--border-color)',
                borderRadius: '10px',
                fontSize: '0.9rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{
                  color: 'var(--text-dim)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  width: '60px'
                }}>
                  Lượt #{index + 1}
                </span>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  color: 'var(--text-main)'
                }}>
                  {item.guess}
                </span>
              </div>

              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                color: badgeColor,
                background: badgeBg,
                padding: '0.25rem 0.65rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: 600,
                border: `1px solid ${badgeColor}30`
              }}>
                {icon}
                {statusText}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
