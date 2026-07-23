import React, { useState } from 'react';
import { Plus, BookOpen, Edit, Trash2, BookPlus } from 'lucide-react';
import SubjectModal from '../components/SubjectModal';

export default function SubjectsPage({ subjects, onSaveSubject, onDeleteSubject }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);

  const handleOpenAdd = () => {
    setEditingSubject(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (subject) => {
    setEditingSubject(subject);
    setIsModalOpen(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.4rem', background: 'linear-gradient(135deg, #c084fc, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Quản Lý Danh Mục Môn Học
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Thêm, chỉnh sửa hoặc xóa danh mục các môn học của bạn (Toán, Văn, Anh, Khoa học, Công nghệ, v.v.)
          </p>
        </div>

        <button onClick={handleOpenAdd} className="btn-glow">
          <Plus size={20} />
          <span>Thêm Môn Học Mới</span>
        </button>
      </div>

      {/* Grid Danh mục Môn Học */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.2rem' }}>
        {subjects.map((sub) => (
          <div
            key={sub.id}
            className="glass-card"
            style={{
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem',
              borderTop: `4px solid ${sub.color}`
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: sub.color, boxShadow: `0 0 8px ${sub.color}` }} />
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)' }}>{sub.name}</h3>
                </div>

                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button 
                    onClick={() => handleOpenEdit(sub)} 
                    className="btn-secondary" 
                    style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
                    title="Chỉnh sửa môn học"
                  >
                    <Edit size={14} />
                  </button>
                  <button 
                    onClick={() => onDeleteSubject(sub.id)} 
                    className="btn-danger" 
                    style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
                    title="Xóa môn học"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {sub.description || 'Chưa có ghi chú mô tả cho môn học này.'}
              </p>
            </div>

            <div style={{ paddingTop: '0.8rem', borderTop: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-dim)' }}>
              <span>ID Danh mục: #{sub.id.slice(-4)}</span>
              <span style={{ color: sub.color, fontWeight: 600 }}>Đang hoạt động</span>
            </div>
          </div>
        ))}
      </div>

      <SubjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onSaveSubject}
        editingSubject={editingSubject}
      />
    </div>
  );
}
