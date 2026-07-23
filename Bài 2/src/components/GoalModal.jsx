import React, { useState, useEffect } from 'react';
import { X, Target, Save } from 'lucide-react';

export default function GoalModal({ isOpen, onClose, onSave, goals = {}, subjects = [] }) {
  const [targetGoals, setTargetGoals] = useState({});

  useEffect(() => {
    if (goals) {
      setTargetGoals({ ...goals });
    }
  }, [goals, isOpen]);

  if (!isOpen) return null;

  const handleChange = (subjectId, value) => {
    setTargetGoals(prev => ({
      ...prev,
      [subjectId]: parseFloat(value) || 0
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(targetGoals);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card" style={{ padding: '1.8rem' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Target color="var(--accent-emerald)" size={22} />
            Thiết Lập Mục Tiêu Học Tập Hàng Tháng
          </h3>
          <button onClick={onClose} className="btn-secondary" style={{ padding: '0.4rem' }}>
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.2rem', lineHeight: 1.5 }}>
          Nhập số giờ mục tiêu bạn muốn hoàn thành trong tháng cho từng môn học:
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxHeight: '350px', overflowY: 'auto', paddingRight: '0.4rem' }}>
            {subjects.map((sub) => (
              <div 
                key={sub.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  background: 'rgba(15, 23, 42, 0.5)',
                  borderRadius: '12px',
                  border: `1px solid ${sub.color}30`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: sub.color }} />
                  <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{sub.name}</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    max="500"
                    style={{ width: '100px', textAlign: 'right' }}
                    className="glass-input"
                    value={targetGoals[sub.id] || 0}
                    onChange={(e) => handleChange(sub.id, e.target.value)}
                  />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Giờ/tháng</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="button" onClick={onClose} className="btn-secondary">Hủy</button>
            <button type="submit" className="btn-glow">
              <Save size={16} /> Lưu Mục Tiêu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
