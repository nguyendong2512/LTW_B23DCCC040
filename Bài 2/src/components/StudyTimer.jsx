import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, Timer, CheckCircle, RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function StudyTimer({ subjects = [], onSaveSession }) {
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [content, setContent] = useState('');
  const [notes, setNotes] = useState('');
  const [showSaveForm, setShowSaveForm] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    if (subjects.length > 0 && !selectedSubjectId) {
      setSelectedSubjectId(subjects[0].id);
    }
  }, [subjects, selectedSubjectId]);

  // Timer interval handling
  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isActive]);

  const formatTime = (totalSec) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  };

  const handleStart = () => {
    if (!selectedSubjectId) return;
    setIsActive(true);
    setShowSaveForm(false);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleStop = () => {
    setIsActive(false);
    if (seconds > 0) {
      setShowSaveForm(true);
    }
  };

  const handleReset = () => {
    setIsActive(false);
    setSeconds(0);
    setShowSaveForm(false);
    setContent('');
    setNotes('');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (seconds <= 0 || !selectedSubjectId) return;

    // Convert seconds to hours (rounded to 2 decimal places, minimum 0.01)
    const durationHours = parseFloat(Math.max(0.01, (seconds / 3600)).toFixed(2));

    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    const dateStr = now.toISOString().slice(0, 16);

    const sub = subjects.find(s => s.id === selectedSubjectId);

    onSaveSession({
      id: Date.now().toString(),
      subjectId: selectedSubjectId,
      date: dateStr,
      durationHours,
      content: content.trim() || `Tự học môn ${sub ? sub.name : ''} (Đồng hồ bấm giờ)`,
      notes: notes.trim()
    });

    // Celebration effect
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 }
    });

    // Reset timer after saving
    handleReset();
  };

  const currentSubject = subjects.find(s => s.id === selectedSubjectId) || { color: '#3b82f6', name: '' };

  return (
    <div className="glass-card" style={{ padding: '1.8rem', background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.8))', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.8rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '0.5rem', borderRadius: '10px' }}>
            <Timer size={24} color="var(--accent-blue)" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Đồng Hồ Bấm Giờ Học Tập</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Chọn môn học và bấm giờ, thời gian sẽ tự động cộng vào tổng tiến độ</p>
          </div>
        </div>

        {/* Subject Selector Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Chọn môn:</span>
          <select
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            disabled={isActive}
            className="glass-input"
            style={{ width: 'auto', minWidth: '160px', fontWeight: 600, color: currentSubject.color }}
          >
            {subjects.map((sub) => (
              <option key={sub.id} value={sub.id} style={{ background: '#0f172a', color: sub.color }}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Digital Stopwatch Display */}
      <div style={{
        textAlign: 'center',
        padding: '1.8rem 1rem',
        background: 'rgba(15, 23, 42, 0.6)',
        borderRadius: '16px',
        border: `1.5px solid ${currentSubject.color}40`,
        boxShadow: isActive ? `0 0 25px ${currentSubject.color}30` : 'none',
        transition: 'all 0.3s ease',
        marginBottom: '1.2rem'
      }}>
        <div style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          fontFamily: 'var(--font-mono)',
          letterSpacing: '2px',
          color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
          textShadow: isActive ? `0 0 20px ${currentSubject.color}` : 'none'
        }}>
          {formatTime(seconds)}
        </div>

        <div style={{ marginTop: '0.4rem', fontSize: '0.9rem', color: currentSubject.color, fontWeight: 600 }}>
          {isActive ? `🔥 Đang bấm giờ học môn: ${currentSubject.name}...` : seconds > 0 ? '⏸️ Tạm dừng bấm giờ' : '👉 Sẵn sàng bấm giờ'}
        </div>
      </div>

      {/* Timer Controls */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap', marginBottom: showSaveForm ? '1.5rem' : '0' }}>
        {!isActive ? (
          <button onClick={handleStart} className="btn-glow" style={{ padding: '0.7rem 1.8rem', background: 'linear-gradient(135deg, #10b981, #06b6d4)', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)' }}>
            <Play size={18} />
            <span>{seconds > 0 ? 'Tiếp Tục Học' : 'Bắt Đầu Bấm Giờ'}</span>
          </button>
        ) : (
          <button onClick={handlePause} className="btn-secondary" style={{ padding: '0.7rem 1.5rem', background: 'rgba(245, 158, 11, 0.2)', borderColor: 'rgba(245, 158, 11, 0.4)', color: 'var(--accent-amber)' }}>
            <Pause size={18} />
            <span>Tạm Dừng</span>
          </button>
        )}

        {seconds > 0 && (
          <>
            <button onClick={handleStop} className="btn-glow" style={{ padding: '0.7rem 1.5rem', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
              <Square size={18} />
              <span>Kết Thúc & Lưu Tiến Độ</span>
            </button>

            <button onClick={handleReset} className="btn-secondary" style={{ padding: '0.7rem 1rem' }} title="Đặt lại">
              <RotateCcw size={18} />
            </button>
          </>
        )}
      </div>

      {/* Save Session Form (Shown after stopping timer) */}
      {showSaveForm && (
        <form onSubmit={handleSave} className="animate-pop" style={{
          marginTop: '1.2rem',
          padding: '1.2rem',
          background: 'rgba(15, 23, 42, 0.7)',
          borderRadius: '14px',
          border: '1px solid var(--card-border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.8rem'
        }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <CheckCircle size={18} />
            Lưu Kết Quả Buổi Học ({formatTime(seconds)} ~ {(seconds / 3600).toFixed(2)} giờ)
          </h4>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
              Nội dung đã học trong buổi này:
            </label>
            <input
              type="text"
              className="glass-input"
              placeholder={`VD: Đã học xong Chương 3 môn ${currentSubject.name}...`}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
              Ghi chú / Nhắc nhở thêm:
            </label>
            <input
              type="text"
              className="glass-input"
              placeholder="VD: Đã làm xong bài tập 1, 2..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.4rem' }}>
            <button type="button" onClick={handleReset} className="btn-secondary">Bỏ Qua</button>
            <button type="submit" className="btn-glow" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
              <Sparkles size={16} /> Cộng Vào Thời Gian Học
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
