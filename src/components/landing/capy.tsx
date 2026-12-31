/** Capybara vẽ nét, dùng ở logo và trang lót sách. */
export function Capy({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M13 21c-3-5 1-9 5-7M46 14c5-2 8 2 5 7" fill="#8a5730" stroke="#8a5730" strokeWidth="3" strokeLinecap="round" />
      <rect x="10" y="13" width="44" height="42" rx="18" fill="#c0834a" />
      <rect x="18" y="31" width="28" height="23" rx="11" fill="#8a5730" />
      <circle cx="27" cy="39" r="2.2" fill="#3a2618" /><circle cx="37" cy="39" r="2.2" fill="#3a2618" />
      <path d="M28 47c2 2 6 2 8 0" fill="none" stroke="#3a2618" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 28c1.5-2 5-2 6.5 0M40.5 28c1.5-2 5-2 6.5 0" fill="none" stroke="#3a2618" strokeWidth="3" strokeLinecap="round" />
      <path d="M8 32C6 4 58 4 56 32" fill="none" stroke="#f0914a" strokeWidth="5" strokeLinecap="round" />
      <rect x="3" y="26" width="10" height="17" rx="5" fill="#f0914a" /><rect x="51" y="26" width="10" height="17" rx="5" fill="#f0914a" />
    </svg>
  );
}
