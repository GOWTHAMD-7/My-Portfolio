interface SocialLinksProps {
  github: string;
  linkedin: string;
  leetcode: string;
  instagram: string;
  className?: string;
}

export function SocialLinks({ github, linkedin, leetcode, instagram, className = '' }: SocialLinksProps) {
  const items = [
    {
      label: 'GitHub',
      href: github,
      icon: (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: linkedin,
      icon: (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
        </svg>
      ),
    },
    {
      label: 'LeetCode',
      href: leetcode,
      icon: (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.48 2.66a1.1 1.1 0 0 1 1.56 1.55l-3.9 3.92h6.8a1.1 1.1 0 0 1 0 2.2h-9l-1.9 1.92a3.35 3.35 0 0 0 0 4.74l2.7 2.71a3.35 3.35 0 0 0 4.74 0l2.14-2.15a1.1 1.1 0 1 1 1.56 1.55l-2.15 2.15a5.55 5.55 0 0 1-7.85 0l-2.7-2.71a5.55 5.55 0 0 1 0-7.85l8-8.03Zm-2.55 9.67h8.2a1.1 1.1 0 1 1 0 2.2h-8.2a1.1 1.1 0 1 1 0-2.2Z" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: instagram,
      icon: (
        <svg
          className="h-[18px] w-[18px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`.trim()}>
      {items.map((net) => (
        <a
          key={net.label}
          href={net.href}
          target="_blank"
          rel="noreferrer"
          aria-label={net.label}
          title={net.label}
          className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--card-border)] bg-[var(--pill-bg)] text-[var(--text-silver)] transition-[border-color,color,background,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-green)] hover:bg-[rgba(var(--accent-green-rgb),0.09)] hover:text-[var(--accent-green)] hover:shadow-[0_0_16px_rgba(var(--accent-green-rgb),0.18)]"
        >
          {net.icon}
        </a>
      ))}
    </div>
  );
}
