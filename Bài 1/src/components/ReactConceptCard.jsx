import React from 'react';

/**
 * 📚 KIẾN THỨC CỐT LÕI: COMPONENT & PROPS
 * - Card thành phần hiển thị khái niệm kiến thức React dùng lại được nhiều lần.
 */
export default function ReactConceptCard({ title, tag, tagClass, description, codeSnippet, icon: Icon }) {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {Icon && <Icon size={22} color="var(--accent-primary)" />}
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)' }}>{title}</h3>
        </div>
        <span className={`concept-tag ${tagClass}`}>{tag}</span>
      </div>

      <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
        {description}
      </p>

      {codeSnippet && (
        <div className="code-box">
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            <code>{codeSnippet}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
