import React, { useState } from 'react';
import { Target, RotateCcw } from 'lucide-react';

/**
 * 📚 KIẾN THỨC CỐT LÕI: COMPONENT, PROPS & STATE
 * - State nội bộ: `inputValue` lưu số người chơi đang gõ vào input (Controlled Component).
 * - Props nhận từ component cha: `onGuess` (hàm callback khi gửi form), `onReset` (chơi lại), `disabled`, `gameState`.
 */
export default function GuessForm({ onGuess, onReset, disabled, gameState }) {
  const [inputValue, setInputValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Validations số nhập vào
    const num = parseInt(inputValue, 10);
    if (isNaN(num)) {
      setErrorMsg('Vui lòng nhập một số hợp lệ!');
      return;
    }
    if (num < 1 || num > 100) {
      setErrorMsg('Số dự đoán phải trong khoảng từ 1 đến 100!');
      return;
    }

    // Gọi hàm callback từ PROPS gửi lên Component cha
    onGuess(num);
    setInputValue(''); // Xóa ô nhập sau khi đoán thành công
  };

  return (
    <div style={{ margin: '1.5rem 0' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ position: 'relative' }}>
          <label style={{
            display: 'block',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: 'var(--text-muted)',
            marginBottom: '0.5rem'
          }}>
            Nhập số của bạn (1 - 100):
          </label>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <input
              type="number"
              min="1"
              max="100"
              placeholder="VD: 50"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              disabled={disabled}
              className="glass-input"
              autoFocus
            />

            <button 
              type="submit" 
              disabled={disabled || !inputValue}
              className="btn-glow"
              style={{ flexShrink: 0 }}
            >
              <Target size={20} />
              <span>Đoán Số</span>
            </button>
          </div>
        </div>

        {/* Thông báo lỗi validation số nhập */}
        {errorMsg && (
          <p className="animate-shake" style={{ color: 'var(--accent-rose)', fontSize: '0.85rem', fontWeight: 600, marginTop: '-0.3rem' }}>
            ⚠️ {errorMsg}
          </p>
        )}

        {/* Nút Chơi lại nếu trò chơi kết thúc hoặc người chơi muốn reset */}
        {gameState !== 'PLAYING' && (
          <button
            type="button"
            onClick={onReset}
            className="btn-glow animate-pop"
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
              boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)',
              width: '100%',
              marginTop: '0.5rem'
            }}
          >
            <RotateCcw size={20} />
            <span>Chơi Lượt Mới (Sinh Số Mới)</span>
          </button>
        )}
      </form>
    </div>
  );
}
