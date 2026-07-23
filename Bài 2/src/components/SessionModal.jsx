import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Save } from 'lucide-react';

export default function SessionModal({ isOpen, onClose, onSave, editingSession, subjects = [] }) {
  const [subjectId, setSubjectId] = useState('');
  const [date, setDate] = useState('');
  const [durationHours, setDurationHours] = useState(1);
  const [content, setContent] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingSession) {
      setSubjectId(editingSession.subjectId || (subjects[0]?.id || ''));
      setDate(editingSession.date || new Date().toISOString().slice(0, 16));
      setDurationHours(editingSession.durationHours || 1);
      setContent(editingSession.content || '');
      setNotes(editingSession.notes || '');
    } else {
      setSubjectId(subjects[0]?.id || '');
      // Format datetime-local string
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      setDate(now.toISOString().slice(0, 16));
      setDurationHours(1.5);
      setContent('');
      setNotes('');
    }
  }, [editingSession, isOpen, subjects]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subjectId || !date || durationHours <= 0) return;

    onSave({
      id: editingSession ? editingSession.id : Date.now().toString(),
      subjectId,
      date,
      durationHours: parseFloat(durationHours),
      content: content.trim(),
      notes: notes.trim()
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card" style={{ padding: '1.8rem' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar color="var(--accent-blue)" size={22} />
            {editingSession ? 'Chỉnh Sửa Lịch Học' : 'Thêm Nhật Ký / Lịch Học Mới'}
          </h3>
          <button onClick={onClose} className="btn-secondary" style={{ padding: '0.4rem' }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Môn Học <span style={{ color: 'var(--accent-rose)' }}>*</span>
            </label>
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="glass-input"
              required
            >
              {subjects.map((sub) => (
                <option key={sub.id} value={sub.id} style={{ background: '#0f172a' }}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                Thời Gian Học (Ngày & Giờ) <span style={{ color: 'var(--accent-rose)' }}>*</span>
              </label>
              <input
                type="datetime-local"
                className="glass-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                Thời Lượng Học (Giờ) <span style={{ color: 'var(--accent-rose)' }}>*</span>
              </label>
              <input
                type="number"
                step="0.5"
                min="0.25"
                max="24"
                className="glass-input"
                placeholder="VD: 1.5"
                value={durationHours}
                onChange={(e) => setDurationHours(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Nội Dung Đã Học <span style={{ color: 'var(--accent-rose)' }}>*</span>
            </label>
            <input
              type="text"
              className="glass-input"
              placeholder="VD: Ôn tập Chương 2, Đọc slide bài giảng..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Ghi Chú Thêm / Nhắc Nhở
            </label>
            <textarea
              className="glass-input"
              rows="3"
              placeholder="Cần làm thêm bài tập số 4, chưa hiểu phần Hooks..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="button" onClick={onClose} className="btn-secondary">Hủy</button>
            <button type="submit" className="btn-glow">
              <Save size={16} /> Lưu Lịch Học
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
