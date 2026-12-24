import React, { useEffect, useState } from 'react';
import {
  Accessibility,
  Contrast,
  Link2,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Type,
  X,
} from 'lucide-react';

export interface A11yState {
  dark: boolean;
  textSize: 'default' | 'lg' | 'xl';
  highContrast: boolean;
  readableSpacing: boolean;
  highlightLinks: boolean;
  reduceMotion: boolean;
}

const STORAGE_KEY = 'tc_a11y_prefs_v1';
const SYNC_EVENT = 'tc-a11y-sync';

const DEFAULT_STATE: A11yState = {
  dark: false,
  textSize: 'default',
  highContrast: false,
  readableSpacing: false,
  highlightLinks: false,
  reduceMotion: false,
};

export function loadA11yState(): A11yState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

export function applyA11yState(state: A11yState) {
  const root = document.documentElement;
  root.classList.toggle('dark', state.dark);
  root.classList.toggle('a11y-text-lg', state.textSize === 'lg');
  root.classList.toggle('a11y-text-xl', state.textSize === 'xl');
  root.classList.toggle('a11y-contrast', state.highContrast);
  root.classList.toggle('a11y-readable', state.readableSpacing);
  root.classList.toggle('a11y-links', state.highlightLinks);
  root.classList.toggle('a11y-reduce-motion', state.reduceMotion);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function toggleThemeMode(): boolean {
  const current = loadA11yState();
  const next = { ...current, dark: !current.dark };
  applyA11yState(next);
  window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: next }));
  return next.dark;
}

export const AccessibilityWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<A11yState>(() => loadA11yState());

  useEffect(() => {
    applyA11yState(state);
  }, [state]);

  useEffect(() => {
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<A11yState>).detail;
      if (detail) setState(detail);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener(SYNC_EVENT, onSync);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const update = (patch: Partial<A11yState>) => {
    setState((prev) => {
      const next = { ...prev, ...patch };
      applyA11yState(next);
      window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: next }));
      return next;
    });
  };

  const resetAll = () => {
    applyA11yState(DEFAULT_STATE);
    setState(DEFAULT_STATE);
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: DEFAULT_STATE }));
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start">
      {open && (
        <div
          role="dialog"
          aria-label="Accessibility and display tools"
          className="mb-3 w-[310px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[4px] border border-[#CBD5E1] bg-white shadow-[0_20px_48px_-12px_rgba(29,57,75,0.28)]"
        >
          {/* Header */}
          <div className="rail-steel-depth flex items-center justify-between px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Accessibility className="h-4 w-4 text-[#DB8D53]" />
              <span className="font-display text-sm font-bold">Accessibility &amp; View</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility tools"
              className="rounded-[4px] p-1 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4 p-4">
            {/* Dark / Light Mode */}
            <div>
              <span className="block font-mono text-[10px] font-semibold tracking-[0.12em] text-[#64748B] uppercase">
                Color Theme
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => update({ dark: false })}
                  className={`flex items-center justify-center gap-1.5 rounded-[4px] border px-3 py-2 text-xs font-semibold transition-colors ${
                    !state.dark
                      ? 'border-[#34637D] bg-[#34637D] text-white'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#1D394B] hover:border-[#DB8D53]'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => update({ dark: true })}
                  className={`flex items-center justify-center gap-1.5 rounded-[4px] border px-3 py-2 text-xs font-semibold transition-colors ${
                    state.dark
                      ? 'border-[#DB8D53] bg-[#DB8D53] text-white'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#1D394B] hover:border-[#DB8D53]'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  <span>Dark</span>
                </button>
              </div>
            </div>

            {/* Text Size */}
            <div>
              <span className="block font-mono text-[10px] font-semibold tracking-[0.12em] text-[#64748B] uppercase">
                Text Size
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'default', label: '100%' },
                    { id: 'lg', label: '112%' },
                    { id: 'xl', label: '125%' },
                  ] as const
                ).map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => update({ textSize: sz.id })}
                    className={`rounded-[4px] border px-2.5 py-2 font-mono text-xs font-semibold transition-colors ${
                      state.textSize === sz.id
                        ? 'border-[#366684] bg-[#366684] text-white'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#1D394B] hover:border-[#DB8D53]'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Accessibility Toggles */}
            <div className="grid grid-cols-2 gap-2">
              {[
                {
                  key: 'highContrast' as const,
                  label: 'High Contrast',
                  icon: <Contrast className="h-3.5 w-3.5" />,
                },
                {
                  key: 'readableSpacing' as const,
                  label: 'Readable Text',
                  icon: <Type className="h-3.5 w-3.5" />,
                },
                {
                  key: 'highlightLinks' as const,
                  label: 'Highlight Links',
                  icon: <Link2 className="h-3.5 w-3.5" />,
                },
                {
                  key: 'reduceMotion' as const,
                  label: 'Reduce Motion',
                  icon: <Sparkles className="h-3.5 w-3.5" />,
                },
              ].map((item) => {
                const active = state[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => update({ [item.key]: !active })}
                    className={`flex items-center gap-2 rounded-[4px] border px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#DB8D53] bg-[#DB8D53] text-white'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#1D394B] hover:border-[#366684]'
                    }`}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Reset */}
            <button
              type="button"
              onClick={resetAll}
              className="flex w-full items-center justify-center gap-1.5 rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] py-2 text-xs font-semibold text-[#475569] transition-colors hover:border-[#1D394B] hover:text-[#1D394B]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset defaults</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open accessibility tools"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-[4px] bg-[#34637D] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D394B]"
      >
        <Accessibility className="h-4 w-4" />
        <span>Accessibility</span>
      </button>
    </div>
  );
};
