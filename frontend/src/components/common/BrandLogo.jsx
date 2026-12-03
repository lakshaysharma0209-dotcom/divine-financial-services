export default function BrandLogo({ variant = 'header' }) {
  if (variant === 'footer') {
    return (
      <div className="flex items-center gap-gutter-sm">
        <div className="w-10 h-10 rounded bg-light-primary-container flex items-center justify-center border border-gold">
          <svg className="w-6 h-6 text-gold" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2L3 6.5V12C3 17.25 6.84 22.05 12 23.25C17.16 22.05 21 17.25 21 12V6.5L12 2Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 14.5L11 12L13 13.5L16.5 9.5"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="font-headline text-title-md text-light-on-primary">
            Divine Financial Services
          </span>
          <span className="font-label text-label-sm text-gold uppercase tracking-wider">
            Loan &amp; Recovery Consultancy
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-gutter-sm shrink-0">
      <div className="w-10 h-10 rounded bg-navy flex items-center justify-center shrink-0 border border-gold">
        <svg className="w-6 h-6 text-gold" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2L3 6.5V12C3 17.25 6.84 22.05 12 23.25C17.16 22.05 21 17.25 21 12V6.5L12 2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 14.5L11 12L13 13.5L16.5 9.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 9.5H16.5V12"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-headline text-title-md text-navy leading-tight">
          Divine Financial
        </span>
        <span className="font-label text-label-sm text-royal-blue tracking-wider uppercase leading-tight">
          Services
        </span>
      </div>
    </div>
  );
}
