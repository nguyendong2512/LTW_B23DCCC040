import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Target, GraduationCap } from 'lucide-react';

export default function Navbar() {
  return (
    <header style={{ marginBottom: '2rem' }}>
      <nav className="glass-card" style={{
        padding: '0.9rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {/* Logo & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            padding: '0.65rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)'
          }}>
            <GraduationCap size={26} color="#ffffff" />
          </div>
          <div>
            <h1 style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              background: 'linear-gradient(to right, #ffffff, #94a3b8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              margin: 0
            }}>
              Quản Lý Tiến Độ Học Tập
            </h1>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Theo Dõi Lịch Học • Danh Mục Môn • Mục Tiêu Hàng Tháng
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <NavLink 
            to="/" 
            end
            style={({ isActive }) => ({
              padding: '0.55rem 1rem',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'all 0.2s ease',
              background: isActive ? 'rgba(59, 130, 246, 0.25)' : 'transparent',
              color: isActive ? '#60a5fa' : 'var(--text-muted)',
              border: isActive ? '1px solid rgba(59, 130, 246, 0.4)' : '1px solid transparent'
            })}
          >
            <LayoutDashboard size={18} />
            <span>Tiến Độ & Lịch Học</span>
          </NavLink>

          <NavLink 
            to="/subjects" 
            style={({ isActive }) => ({
              padding: '0.55rem 1rem',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'all 0.2s ease',
              background: isActive ? 'rgba(139, 92, 246, 0.25)' : 'transparent',
              color: isActive ? '#c084fc' : 'var(--text-muted)',
              border: isActive ? '1px solid rgba(139, 92, 246, 0.4)' : '1px solid transparent'
            })}
          >
            <BookOpen size={18} />
            <span>Danh Mục Môn Học</span>
          </NavLink>

          <NavLink 
            to="/goals" 
            style={({ isActive }) => ({
              padding: '0.55rem 1rem',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'all 0.2s ease',
              background: isActive ? 'rgba(16, 185, 129, 0.25)' : 'transparent',
              color: isActive ? '#34d399' : 'var(--text-muted)',
              border: isActive ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid transparent'
            })}
          >
            <Target size={18} />
            <span>Mục Tiêu Hàng Tháng</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
