import React, { useState, useEffect } from 'react';
import { Trophy, Trash2, Calendar, Target, Hash, CheckCircle2, XCircle } from 'lucide-react';

/**
 * 📚 KIẾN THỨC CỐT LÕI: STATE, LIFECYCLE (useEffect) & LOCALSTORAGE
 * - Trang Lịch Sử tải dữ liệu các ván chơi đã lưu từ localStorage bằng `useEffect` (Mount phase).
 */
export default function HistoryPage() {
  const [historyList, setHistoryList] = useState([]);

  // Load history data from localStorage when component mounts
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const saved = localStorage.getItem('guess_game_history');
    if (saved) {
      try {
        setHistoryList(JSON.parse(saved));
      } catch (e) {
        console.error('Lỗi đọc history:', e);
      }
    }
  };

  const clearHistory = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử đấu?')) {
      localStorage.removeItem('guess_game_history');
      localStorage.removeItem('guess_game_stats');
      setHistoryList([]);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="glass-card" style={{ padding: '1.8rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Trophy color="var(--accent-amber)" size={26} />
            Lịch Sử & Nhật Ký Ván Đấu
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
            Tự động lưu bởi React LifeCycle (`useEffect`) vào LocalStorage
          </p>
        </div>

        {historyList.length > 0 && (
          <button 
            onClick={clearHistory}
            className="btn-secondary"
            style={{ color: 'var(--accent-rose)', borderColor: 'rgba(244,63,94,0.3)' }}
          >
            <Trash2 size={16} />
            <span>Xóa Lịch Sử</span>
          </button>
        )}
      </div>

      {historyList.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Trophy size={48} color="#475569" style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Chưa có ván đấu nào được ghi nhận!</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.4rem' }}>Hãy sang trang <strong>Trò Chơi</strong> để thực hiện lượt đoán đầu tiên của bạn.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {historyList.map((item) => {
            const isWin = item.result === 'THẮNG';
            return (
              <div 
                key={item.id} 
                className="glass-card"
                style={{
                  padding: '1.2rem 1.5rem',
                  borderLeft: `4px solid ${isWin ? 'var(--accent-emerald)' : 'var(--accent-rose)'}`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    {isWin ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--accent-emerald)', background: 'rgba(16,185,129,0.15)', padding: '0.3rem 0.75rem', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem' }}>
                        <CheckCircle2 size={16} /> THẮNG
                      </span>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--accent-rose)', background: 'rgba(244,63,94,0.15)', padding: '0.3rem 0.75rem', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem' }}>
                        <XCircle size={16} /> THUA (HẾT LƯỢT)
                      </span>
                    )}

                    <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar size={14} /> {item.date}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>
                      Số bí mật: <strong style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>{item.targetNumber}</strong>
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      Số lượt dùng: <strong style={{ color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>{item.attemptsUsed}/10</strong>
                    </span>
                  </div>
                </div>

                {/* Chips lượt đoán */}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  {item.history?.map((h, i) => (
                    <span 
                      key={i}
                      style={{
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '6px',
                        background: 'rgba(15, 23, 42, 0.6)',
                        border: '1px solid var(--border-color)',
                        color: h.type === 'CORRECT' ? '#34d399' : h.type === 'TOO_HIGH' ? '#f87171' : '#fbbf24'
                      }}
                    >
                      #{i+1}: {h.guess} ({h.type === 'CORRECT' ? 'Đúng' : h.type === 'TOO_HIGH' ? 'Cao' : 'Thấp'})
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
