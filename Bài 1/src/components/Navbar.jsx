import React from 'react';
import { NavLink } from 'react-router-dom';
import { Gamepad2, BookOpen, Trophy, Sparkles } from 'lucide-react';

/**
 * 📚 KIẾN THỨC CỐT LÕI: ROUTE & COMPONENT
 * - Navbar là 1 Functional Component giúp điều hướng giữa các Route trong ứng dụng.
 * - NavLink từ `react-router-dom` tự động thêm class 'active' khi URL trùng khớp.
 */
export default function Navbar() {
  return (
    <header style={{ marginBottom: '2rem' }}>
      <nav className="glass-card" style={{
        padding: '0.8rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {/* Logo & Brand Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            padding: '0.6rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)'
          }}>
            <Gamepad2 size={24} color="#ffffff" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em', background: 'linear-gradient(to right, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
              Guess The Number
            </h1>
          </div>
        </div>

        {/* Navigation Links using React Router NavLink */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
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
              background: isActive ? 'rgba(99, 102, 241, 0.25)' : 'transparent',
              color: isActive ? '#818cf8' : 'var(--text-muted)',
              border: isActive ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent'
            })}
          >
            <Gamepad2 size={18} />
            <span>Trò Chơi</span>
          </NavLink>

          <NavLink 
            to="/history" 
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
              background: isActive ? 'rgba(168, 85, 247, 0.25)' : 'transparent',
              color: isActive ? '#c084fc' : 'var(--text-muted)',
              border: isActive ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid transparent'
            })}
          >
            <Trophy size={18} />
            <span>Lịch Sử Đấu</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
