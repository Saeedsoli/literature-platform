import type { ReactNode } from 'react';

export default function SecretChapterLayout({ children }: { children: ReactNode }) {
  // This layout removes the default header and footer and applies a dark theme.
  return (
    <div className="bg-slate-900 text-slate-300 min-h-screen font-serif">
      {children}
    </div>
  );
}