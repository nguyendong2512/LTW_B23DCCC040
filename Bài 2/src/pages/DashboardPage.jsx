import React, { useState } from 'react';
import { Plus, BookOpen, Clock, Calendar, Search, Trash2, Edit, CheckCircle2, AlertCircle, Trophy, Sparkles } from 'lucide-react';
import SessionModal from '../components/SessionModal';
import SubjectModal from '../components/SubjectModal';
import StudyTimer from '../components/StudyTimer';

export default function DashboardPage({ subjects, sessions, goals, onSaveSession, onDeleteSession, onSaveSubject }) {
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);

  const [selectedSubjectId, setSelectedSubjectId] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate statistics for current month
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlySessions = sessions.filter(s => {
    const d = new Date(s.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalMonthlyHours = monthlySessions.reduce((sum, s) => sum + (s.durationHours || 0), 0);

  // Total Goal target hours
  const totalGoalHours = Object.values(goals).reduce((sum, val) => sum + (val || 0), 0);

  // Overall Goal percentage
  const goalPercentage = totalGoalHours > 0 ? Math.min(100, Math.round((totalMonthlyHours / totalGoalHours) * 100)) : 0;
  const isGoalAchieved = totalGoalHours > 0 && totalMonthlyHours >= totalGoalHours;

  // Filtered sessions list
  const filteredSessions = sessions.filter(s => {
    const matchesSubject = selectedSubjectId === 'ALL' || s.subjectId === selectedSubjectId;
    const matchesQuery = !searchQuery || 
      (s.content && s.content.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (s.notes && s.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSubject && matchesQuery;
  }).sort((a, b) => new Date(b.date) - new Date(a.date));

  const handleOpenAddSession = () => {
    setEditingSession(null);
    setIsSessionModalOpen(true);
  };

  const handleOpenEditSession = (session) => {
    setEditingSession(session);
    setIsSessionModalOpen(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Banner & Quick Actions */}
      <div className="glass-card" style={{ padding: '1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.4rem', background: 'linear-gradient(135deg, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Nhật Ký & Tiến Độ Học Tập
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Tháng {currentMonth + 1}/{currentYear} • Quản lý lịch học và theo dõi hoàn thành mục tiêu
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button onClick={() => setIsSubjectModalOpen(true)} className="btn-secondary">
            <BookOpen size={18} />
            <span>Thêm Môn Học</span>
          </button>

          <button onClick={handleOpenAddSession} className="btn-glow">
            <Plus size={20} />
            <span>Thêm Lịch Học Mới</span>
          </button>
        </div>
      </div>

      {/* Overview Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.2rem' }}>
        {/* Card 1: Total Study Time */}
        <div className="glass-card" style={{ padding: '1.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 600 }}>Tổng thời lượng tháng này</span>
            <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '0.5rem', borderRadius: '10px' }}>
              <Clock size={20} color="var(--accent-blue)" />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--text-main)' }}>
            {totalMonthlyHours.toFixed(2)} <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-muted)' }}>giờ</span>
          </div>
          <div style={{ marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--text-dim)' }}>
            Tích lũy từ {monthlySessions.length} buổi học trong tháng
          </div>
        </div>

        {/* Card 2: Monthly Goal Progress */}
        <div className="glass-card" style={{ padding: '1.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 600 }}>Mục tiêu tháng ({totalGoalHours}h)</span>
            <div style={{ background: isGoalAchieved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)', padding: '0.5rem', borderRadius: '10px' }}>
              <Trophy size={20} color={isGoalAchieved ? 'var(--accent-emerald)' : 'var(--accent-amber)'} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: isGoalAchieved ? 'var(--accent-emerald)' : 'var(--accent-amber)' }}>
              {goalPercentage}%
            </span>

            {isGoalAchieved ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--accent-emerald)', background: 'rgba(16, 185, 129, 0.15)', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700 }}>
                <CheckCircle2 size={14} /> Hoàn Thành
              </span>
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--accent-amber)', background: 'rgba(245, 158, 11, 0.15)', padding: '0.25rem 0.6rem', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700 }}>
                <AlertCircle size={14} /> Chưa Đạt
              </span>
            )}
          </div>

          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill"
              style={{
                width: `${goalPercentage}%`,
                background: isGoalAchieved 
                  ? 'linear-gradient(90deg, #10b981, #059669)'
                  : 'linear-gradient(90deg, #f59e0b, #3b82f6)'
              }}
            />
          </div>
        </div>
      </div>

      {/* Interactive Study Stopwatch Component */}
      <StudyTimer 
        subjects={subjects} 
        onSaveSession={onSaveSession} 
      />

      {/* Filter and Search Bar */}
      <div className="glass-card" style={{ padding: '1rem 1.4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            className="glass-input"
            placeholder="Tìm theo nội dung, ghi chú..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', background: 'transparent', padding: '0.4rem 0' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Lọc môn:</span>
          <select
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="glass-input"
            style={{ width: 'auto', minWidth: '150px' }}
          >
            <option value="ALL" style={{ background: '#0f172a' }}>Tất cả môn học</option>
            {subjects.map((sub) => (
              <option key={sub.id} value={sub.id} style={{ background: '#0f172a' }}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Study Sessions List */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={20} color="var(--accent-blue)" />
            Danh Sách Lịch / Nhật Ký Học ({filteredSessions.length})
          </h3>
        </div>

        {filteredSessions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
            <Calendar size={48} style={{ opacity: 0.3, marginBottom: '0.8rem' }} />
            <p style={{ fontSize: '1rem', fontWeight: 600 }}>Chưa có lịch học nào!</p>
            <p style={{ fontSize: '0.85rem', marginTop: '0.3rem' }}>Bấm nút "Thêm Lịch Học Mới" để ghi nhận buổi học của bạn.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {filteredSessions.map((session) => {
              const sub = subjects.find(s => s.id === session.subjectId) || { name: 'Môn chưa rõ', color: '#64748b' };
              const formattedDate = new Date(session.date).toLocaleString('vi-VN', {
                day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
              });

              return (
                <div
                  key={session.id}
                  style={{
                    padding: '1rem 1.2rem',
                    background: 'rgba(15, 23, 42, 0.5)',
                    borderLeft: `4px solid ${sub.color}`,
                    borderRadius: '12px',
                    borderTop: '1px solid var(--card-border)',
                    borderRight: '1px solid var(--card-border)',
                    borderBottom: '1px solid var(--card-border)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span style={{
                        background: `${sub.color}25`,
                        color: sub.color,
                        padding: '0.25rem 0.65rem',
                        borderRadius: '8px',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        border: `1px solid ${sub.color}40`
                      }}>
                        {sub.name}
                      </span>

                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={14} /> {formattedDate}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--accent-cyan)' }}>
                        ⏱️ {session.durationHours} giờ
                      </span>

                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button 
                          onClick={() => handleOpenEditSession(session)} 
                          className="btn-secondary" 
                          style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
                          title="Sửa lịch học"
                        >
                          <Edit size={14} />
                        </button>
                        <button 
                          onClick={() => onDeleteSession(session.id)} 
                          className="btn-danger" 
                          style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
                          title="Xóa lịch học"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    📖 {session.content}
                  </div>

                  {session.notes && (
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.03)', padding: '0.4rem 0.75rem', borderRadius: '8px' }}>
                      💡 Ghi chú: {session.notes}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modals */}
      <SessionModal
        isOpen={isSessionModalOpen}
        onClose={() => setIsSessionModalOpen(false)}
        onSave={onSaveSession}
        editingSession={editingSession}
        subjects={subjects}
      />

      <SubjectModal
        isOpen={isSubjectModalOpen}
        onClose={() => setIsSubjectModalOpen(false)}
        onSave={onSaveSubject}
      />
    </div>
  );
}
