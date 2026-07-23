import React, { useState, useEffect } from 'react';
import { X, BookPlus, Save } from 'lucide-react';

export default function SubjectModal({ isOpen, onClose, onSave, editingSubject }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editingSubject) {
      setName(editingSubject.name || '');
      setColor(editingSubject.color || '#3b82f6');
      setDescription(editingSubject.description || '');
    } else {
      setName('');
      setColor('#3b82f6');
      setDescription('');
    }
  }, [editingSubject, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      id: editingSubject ? editingSubject.id : Date.now().toString(),
      name: name.trim(),
      color,
      description: description.trim()
    });
    onClose();
  };

  const presetColors = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#06b6d4', '#ef4444'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card" style={{ padding: '1.8rem' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookPlus color={color} size={22} />
            {editingSubject ? 'Chỉnh Sửa Môn Học' : 'Thêm Môn Học Mới'}
          </h3>
          <button onClick={onClose} className="btn-secondary" style={{ padding: '0.4rem' }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Tên Môn Học <span style={{ color: 'var(--accent-rose)' }}>*</span>
            </label>
            <input
              type="text"
              className="glass-input"
              placeholder="VD: Toán Cao Cấp, Lập Trình Web..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Màu Sắc Nhận Diện
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {presetColors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: c,
                    border: color === c ? '3px solid white' : 'none',
                    cursor: 'pointer',
                    boxShadow: color === c ? `0 0 10px ${c}` : 'none'
                  }}
                />
              ))}
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                style={{ width: '36px', height: '36px', border: 'none', background: 'transparent', cursor: 'pointer' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Mô Tả / Ghi Chú Môn Học
            </label>
            <textarea
              className="glass-input"
              rows="3"
              placeholder="Ghi chú về giảng viên, tài liệu..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="button" onClick={onClose} className="btn-secondary">Hủy</button>
            <button type="submit" className="btn-glow">
              <Save size={16} /> Lưu Môn Học
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
