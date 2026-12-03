/**
 * A button that opens a short list of actions: the toolbar groups its
 * actions this way (usability test: "I see every option at once"). The list
 * is placed with fixed coordinates, so a row that scrolls sideways on a phone
 * does not clip it.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface MenuItem {
  label: string;
  hint?: string;
  onSelect: () => void;
}

export function Menu({
  label,
  short,
  items,
  icon,
}: {
  label: string;
  /** a shorter name for a phone, where the whole toolbar has to fit in one row */
  short?: string;
  items: MenuItem[];
  icon?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // placed under the button once the list is drawn and its width known, kept inside the screen;
  // then the first item takes the focus
  useLayoutEffect(() => {
    const el = list.current;
    if (!open || !button.current || !el) return;
    const b = button.current.getBoundingClientRect();
    const width = el.offsetWidth;
    const rtl = getComputedStyle(button.current).direction === 'rtl';
    const want = rtl ? b.right - width : b.left;
    el.style.top = `${b.bottom + 4}px`;
    el.style.left = `${Math.max(8, Math.min(want, window.innerWidth - width - 8))}px`;
    el.style.visibility = 'visible';
    el.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      const t = e.target as Node;
      if (!list.current?.contains(t) && !button.current?.contains(t)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const items = Array.from(
          list.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [],
        );
        const i = items.indexOf(document.activeElement as HTMLButtonElement);
        const next = items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length];
        next?.focus();
        e.preventDefault();
      }
    };
    const away = () => setOpen(false);
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', key);
    window.addEventListener('resize', away);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', key);
      window.removeEventListener('resize', away);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="menu-button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {icon && (
          <span className="menu-icon" aria-hidden="true">
            {icon}
          </span>
        )}
        {short ? (
          <>
            <span className="label-long">{label}</span>
            <span className="label-short">{short}</span>
          </>
        ) : (
          label
        )}
        <span className="menu-caret" aria-hidden="true">
          ▾
        </span>
      </button>
      {open && (
        <div
          ref={list}
          className="menu-list"
          role="menu"
          aria-label={label}
          // measured first, then placed (above)
          style={{ top: 0, left: 0, visibility: 'hidden' }}
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              aria-label={item.label}
              title={item.hint}
              onClick={() => {
                setOpen(false);
                item.onSelect();
              }}
            >
              {item.label}
              {item.hint && <small>{item.hint}</small>}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
