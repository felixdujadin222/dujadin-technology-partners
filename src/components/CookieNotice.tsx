import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'dujadin_cookie_consent';

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential-only') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie notice"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-xl border border-slate-700 bg-[#0A1628] p-4 text-sm text-slate-200 shadow-2xl sm:left-auto sm:right-6"
    >
      <p className="leading-relaxed">
        We use essential cookies to keep this site working reliably. If we enable
        privacy-respecting analytics, we only activate them with your permission.{' '}
        <Link to="/privacy-policy" className="font-medium text-[#2DD4BF] underline">
          Read our Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap justify-end gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice('essential-only')}
          className="rounded-lg border border-slate-600 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-400 hover:text-white"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="rounded-lg bg-[#2DD4BF] px-3.5 py-2 text-xs font-semibold text-[#0A1628] transition-colors hover:bg-[#5EEAD4]"
        >
          Accept analytics
        </button>
      </div>
    </aside>
  );
}
