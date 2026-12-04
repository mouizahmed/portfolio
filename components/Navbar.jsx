import React, { useState, useEffect } from 'react';
import { BsFillSunFill, BsFillMoonFill } from 'react-icons/bs';
import { useTheme } from 'next-themes';

const Navbar = () => {
  const { systemTheme, theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <nav aria-label="Theme controls" className="-mr-2.5 shrink-0">
        <div className="h-9 w-9" aria-hidden="true" />
      </nav>
    );
  }

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDark = currentTheme === 'dark';

  return (
    <nav aria-label="Theme controls" className="-mr-2.5 shrink-0">
      <button
        type="button"
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#141418] transition-[background-color,transform,color] duration-150 hover:bg-black/[0.05] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-[#ede9f7] dark:hover:bg-white/[0.08] dark:focus-visible:ring-offset-[#111111]"
        style={{ touchAction: 'manipulation' }}
      >
        {isDark ? (
          <BsFillSunFill className="h-4 w-4" aria-hidden="true" />
        ) : (
          <BsFillMoonFill className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </nav>
  );
};

export default Navbar;
