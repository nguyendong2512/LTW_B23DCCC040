import React, { useState } from 'react';
import { Target, Trophy, CheckCircle2, AlertCircle, Edit3, Award } from 'lucide-react';
import GoalModal from '../components/GoalModal';

export default function GoalsPage({ subjects, sessions, goals, onSaveGoals }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  // Filter sessions in current month
  const monthlySessions = sessions.filter(s => {
    const d = new Date(s.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.4rem', background: 'linear-gradient(135deg, #34d399, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Mục Tiêu Học Tập Hàng Tháng
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Tháng {currentMonth + 1}/{currentYear} • Thiết lập & theo dõi mức độ hoàn thành chỉ tiêu giờ học cho từng môn
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn-glow">
          <Edit3 size={18} />
          <span>Thiết Lập Mục Tiêu</span>
        </button>
      </div>

      {/* Grid Mục tiêu từng môn */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.2rem' }}>
        {subjects.map((sub) => {
          const targetHours = goals[sub.id] || 0;
          const learnedHours = monthlySessions
            .filter(s => s.subjectId === sub.id)
            .reduce((sum, s) => sum + (s.durationHours || 0), 0);

          const percent = targetHours > 0 ? Math.min(100, Math.round((learnedHours / targetHours) * 100)) : 0;
          const isAchieved = targetHours > 0 && learnedHours >= targetHours;

          return (
            <div
              key={sub.id}
              className="glass-card"
              style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                borderLeft: `4px solid ${sub.color}`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: sub.color }} />
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{sub.name}</h3>
                </div>

                {targetHours > 0 ? (
                  isAchieved ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--accent-emerald)', background: 'rgba(16, 185, 129, 0.15)', padding: '0.2rem 0.6rem', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700 }}>
                      <CheckCircle2 size={14} /> Hoàn Thành
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--accent-amber)', background: 'rgba(245, 158, 11, 0.15)', padding: '0.2rem 0.6rem', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700 }}>
                      <AlertCircle size={14} /> Chưa Đạt
                    </span>
                  )
                ) : (
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.6rem', borderRadius: '8px' }}>
                    Chưa đặt mục tiêu
                  </span>
                )}
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Đã học / Mục tiêu:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                    <strong style={{ color: sub.color }}>{learnedHours}h</strong> / {targetHours}h
                  </span>
                </div>

                <div className="progress-bar-bg">
                  <div
                    className="progress-bar-fill"
                    style={{
                      width: `${percent}%`,
                      background: isAchieved 
                        ? 'linear-gradient(90deg, #10b981, #059669)'
                        : `linear-gradient(90deg, ${sub.color}, #3b82f6)`
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <span>Tiến độ: <strong style={{ color: 'var(--text-main)' }}>{percent}%</strong></span>
                {targetHours > 0 && (
                  <span>
                    {isAchieved 
                      ? '🎉 Đã đạt mục tiêu tháng!' 
                      : `Còn thiếu ${(targetHours - learnedHours).toFixed(1)}h`}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <GoalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onSaveGoals}
        goals={goals}
        subjects={subjects}
      />
    </div>
  );
}
