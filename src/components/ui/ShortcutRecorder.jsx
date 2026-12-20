import React, { useState } from 'react';
import { RESERVED_FLOW_LAUNCHER_SHORTCUT } from '../../config/defaults.js';

export function ShortcutRecorder({ label, value, onChange }) {
  const [recording, setRecording] = useState(false);
  const [warning, setWarning] = useState('');

  const handleKeyDown = (e) => {
    if (!recording) return;
    e.preventDefault();
    e.stopPropagation();

    if (e.key === 'Escape') {
      setRecording(false);
      setWarning('');
      return;
    }

    const parts = [];
    if (e.ctrlKey) parts.push('Ctrl');
    if (e.altKey) parts.push('Alt');
    if (e.shiftKey) parts.push('Shift');
    if (e.metaKey) parts.push('Super');

    const ignored = ['Control', 'Alt', 'Shift', 'Meta'];
    if (ignored.includes(e.key)) return;

    const mainKey = e.key === ' ' ? 'Space' : e.key.length === 1 ? e.key.toUpperCase() : e.key;
    parts.push(mainKey);
    const combo = parts.join('+');

    if (combo.toLowerCase() === RESERVED_FLOW_LAUNCHER_SHORTCUT.toLowerCase()) {
      setWarning('Direservasi untuk Flow Launcher (Alt+Space). Pilih kombinasi lain.');
      return;
    }

    setWarning('');
    setRecording(false);
    onChange(combo);
  };

  return (
    <div className="py-1.5 border-b border-white/5 last:border-b-0">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-[var(--aura-text)]">{label}</span>
        <button
          type="button"
          onClick={() => {
            setRecording((prev) => !prev);
            setWarning('');
          }}
          onKeyDown={handleKeyDown}
          onBlur={() => setRecording(false)}
          className={`px-2.5 py-1 text-[11px] font-mono rounded-md border transition-colors ${
            recording
              ? 'border-[var(--aura-accent)] text-[var(--aura-accent)] bg-[var(--aura-accent)]/15'
              : 'border-[var(--aura-border-muted)] text-[var(--aura-text)] bg-black/25 hover:border-[var(--aura-accent)]/60'
          }`}
        >
          {recording ? 'Tekan kombinasi... (Esc batal)' : value || 'Belum diatur'}
        </button>
      </div>
      {warning && <p className="text-[11px] text-[var(--aura-danger)] mt-1">{warning}</p>}
    </div>
  );
}
