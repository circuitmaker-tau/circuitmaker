/**
 * Buttons that type the course's symbols into an expression field (usability
 * test: "buttons for times, plus and NOT, so I don't fight the keyboard
 * syntax"). The symbol goes in where the cursor is, and the cursor stays after it.
 */
import type { RefObject } from 'react';
import { flushSync } from 'react-dom';
import { tr } from '../i18n/lang';

const KEYS: { text: string; he: string; en: string }[] = [
  { text: "'", he: "משלים (NOT): '", en: "complement (NOT): '" },
  { text: '·', he: 'מכפלה (AND): ·', en: 'product (AND): ·' },
  { text: ' + ', he: 'סכום (OR): +', en: 'sum (OR): +' },
  { text: ' ⊕ ', he: 'XOR: ⊕', en: 'XOR: ⊕' },
  { text: '(', he: 'סוגר פותח', en: 'opening bracket' },
  { text: ')', he: 'סוגר סוגר', en: 'closing bracket' },
];

type Field = HTMLInputElement | HTMLTextAreaElement;

export function SymbolKeys({
  field,
  onChange,
}: {
  field: RefObject<Field | null>;
  onChange: (value: string) => void;
}) {
  const insert = (text: string) => {
    const el = field.current;
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const value = el.value.slice(0, start) + text + el.value.slice(end);
    // written now, so the cursor can be put right after the symbol
    flushSync(() => onChange(value));
    const caret = start + text.length;
    el.focus();
    el.setSelectionRange(caret, caret);
  };
  return (
    <span className="symbol-keys" role="group" aria-label={tr('סמלים', 'Symbols')}>
      {KEYS.map((k) => (
        <button
          key={k.text}
          type="button"
          dir="ltr"
          aria-label={tr(k.he, k.en)}
          title={tr(k.he, k.en)}
          // keep the focus (and the cursor) in the field
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => insert(k.text)}
        >
          {k.text.trim()}
        </button>
      ))}
    </span>
  );
}
