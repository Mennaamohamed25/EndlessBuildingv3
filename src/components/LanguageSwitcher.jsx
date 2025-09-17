'use client';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  // Track if the component has mounted (to avoid hydration mismatch)
  const [mounted, setMounted] = useState(false);

  // Controls whether the language dropdown is open
  const [open, setOpen] = useState(false);

  // Stores the current locale
  const [currentLocale, setCurrentLocale] = useState('en');

  // When the component mounts or pathname changes, detect the locale from the URL
  useEffect(() => {
    const localeFromPath = pathname.split('/')[1] || 'en';
    setCurrentLocale(localeFromPath);
    setMounted(true);
  }, [pathname]);

  // Do not render until after mounting to prevent server/client mismatch
  if (!mounted) return null;

  // Available language options
  const options = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
  ];

  // Find the currently selected option for the button label
  const buttonOption = options.find(o => o.code === currentLocale);

  // Handle language change
  const handleChange = (lang) => {
    setOpen(false);
    setCurrentLocale(lang);
    // Save chosen language to cookie for next-intl
    document.cookie = `NEXT_LOCALE=${lang}; path=/`;

    // Replace the first URL segment with the new language
    const segments = pathname.split('/');
    segments[1] = lang;
    const newPath = segments.join('/');
    // Navigate to the new path and refresh
    router.push(newPath);
    router.refresh();
  };

  return (
    <div className="relative inline-block text-left">
      {/* Button that toggles the dropdown */}
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center w-32 px-2 py-1 rounded-md cursor-pointer"
      >
        <span>{buttonOption.label}</span>
        {/* Down/up arrow icon */}
        <svg
          className={`w-5 h-5 ms-2 transition-transform ${open ? 'rotate-180' : 'rotate-0'}`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown with language options */}
      {open && (
        <div className="absolute right-0 mt-2 w-32 bg-dropdown border border-gray-200 rounded-md shadow-lg z-50">
          {options.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleChange(lang.code)}
              className={`block w-full px-3 py-2 text-left hover:bg-gray-100 transition ${
                currentLocale === lang.code ? 'font-bold text-secondary' : ''
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
