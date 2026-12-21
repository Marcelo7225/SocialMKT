'use client';

import {
  KeyboardEvent,
  ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import useCookie from 'react-use-cookie';
import EventEmitter from 'events';
import { useT } from '@gitroom/react/translation/get.transation.service.client';

export type ThemeMode = 'dark' | 'light';
export type ThemePreference = ThemeMode | 'system';

export const modeEmitter = new EventEmitter();
export const THEME_PREFERENCE_EVENT = 'socialmkt-theme-preference';

const normalizePreference = (value: string | undefined): ThemePreference =>
  value === 'light' || value === 'dark' || value === 'system'
    ? value
    : 'system';

export const applyThemeMode = (mode: ThemeMode) => {
  document.body.classList.remove('dark', 'light');
  document.body.classList.add(mode);
  document.documentElement.style.colorScheme = mode;
};

export const useResolvedTheme = (): ThemeMode => {
  const [mode, setMode] = useState<ThemeMode>('dark');

  useEffect(() => {
    const onChange = (value: ThemeMode) => setMode(value);
    const current = document.body.classList.contains('light') ? 'light' : 'dark';

    setMode(current);
    modeEmitter.on('mode', onChange);

    return () => {
      modeEmitter.off('mode', onChange);
    };
  }, []);

  return mode;
};

export const ThemeManager = ({
  initialPreference,
}: {
  initialPreference?: string;
}): ReactNode => {
  const [preference, setPreference] = useState<ThemePreference>(() =>
    normalizePreference(initialPreference)
  );

  useEffect(() => {
    const onPreferenceChange = (event: Event) => {
      setPreference(
        normalizePreference((event as CustomEvent<ThemePreference>).detail)
      );
    };

    window.addEventListener(THEME_PREFERENCE_EVENT, onPreferenceChange);
    return () =>
      window.removeEventListener(THEME_PREFERENCE_EVENT, onPreferenceChange);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: light)');
    const apply = () => {
      const next: ThemeMode =
        preference === 'system'
          ? query.matches
            ? 'light'
            : 'dark'
          : preference;

      applyThemeMode(next);
      modeEmitter.emit('mode', next);
    };

    apply();

    if (preference !== 'system') {
      return;
    }

    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, [preference]);

  return null;
};

const SunIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 22 22"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M10.75 1V3M10.75 19V21M2.75 11H0.75M5.06412 5.31412L3.6499 3.8999M16.4359 5.31412L17.8501 3.8999M5.06412 16.69L3.6499 18.1042M16.4359 16.69L17.8501 18.1042M20.75 11H18.75M15.75 11C15.75 13.7614 13.5114 16 10.75 16C7.98858 16 5.75 13.7614 5.75 11C5.75 8.23858 7.98858 6 10.75 6C13.5114 6 15.75 8.23858 15.75 11Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MoonIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M21.625 12.9011C20.2967 15.231 17.7898 16.8019 14.916 16.8019C10.6539 16.8019 7.19884 13.3468 7.19884 9.08473C7.19884 6.21071 8.76993 3.70363 11.1001 2.37549C6.20501 2.83962 2.37561 6.96182 2.37561 11.9784C2.37561 17.306 6.69447 21.6248 12.0221 21.6248C17.0384 21.6248 21.1605 17.7959 21.625 12.9011Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MonitorIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4.5 10.5L8.2 14.2L15.5 6.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ModeComponent = () => {
  const t = useT();
  const [preferenceCookie, setPreferenceCookie] = useCookie('mode', 'system');
  const preference = normalizePreference(preferenceCookie);
  const resolvedTheme = useResolvedTheme();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const options: Array<{
    value: ThemePreference;
    label: string;
    hint?: string;
    icon: ReactNode;
  }> = [
    { value: 'light', label: t('theme_light', 'Light'), icon: <SunIcon size={16} /> },
    { value: 'dark', label: t('theme_dark', 'Dark'), icon: <MoonIcon size={16} /> },
    {
      value: 'system',
      label: t('theme_system', 'System'),
      hint: t('theme_system_hint', 'Follows your system appearance'),
      icon: <MonitorIcon />,
    },
  ];

  useEffect(() => {
    if (!open) {
      return;
    }

    const selected = options.findIndex((option) => option.value === preference);
    optionRefs.current[Math.max(0, selected)]?.focus();

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const choose = useCallback(
    (value: ThemePreference) => {
      setPreferenceCookie(value);
      window.dispatchEvent(
        new CustomEvent(THEME_PREFERENCE_EVENT, { detail: value })
      );
      setOpen(false);
      triggerRef.current?.focus();
    },
    [setPreferenceCookie]
  );

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = optionRefs.current.findIndex(
      (option) => option === document.activeElement
    );
    const last = options.length - 1;
    let next = current;

    if (event.key === 'ArrowDown') {
      next = current === last ? 0 : current + 1;
    } else if (event.key === 'ArrowUp') {
      next = current <= 0 ? last : current - 1;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = last;
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    } else if (event.key === 'Tab') {
      setOpen(false);
      return;
    } else {
      return;
    }

    event.preventDefault();
    optionRefs.current[next]?.focus();
  };

  return (
    <div className="smk-theme" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className="smk-theme-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t('theme_switch', 'Change theme')}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        {resolvedTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={t('theme_selector', 'Theme selector')}
          className="smk-theme-popover"
          onKeyDown={onMenuKeyDown}
        >
          {options.map((option, index) => {
            const selected = preference === option.value;
            return (
              <button
                key={option.value}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                tabIndex={selected ? 0 : -1}
                className="smk-theme-opt"
                onClick={() => choose(option.value)}
              >
                <span className="smk-theme-opt-icon">{option.icon}</span>
                <span className="smk-theme-opt-copy">
                  <span className="smk-theme-opt-title">{option.label}</span>
                  {option.hint && (
                    <span className="smk-theme-opt-sub">{option.hint}</span>
                  )}
                </span>
                {selected && (
                  <span className="smk-theme-opt-check">
                    <CheckIcon />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ModeComponent;
