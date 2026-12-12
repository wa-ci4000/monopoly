import type { ReactNode } from 'react';

export function Overlay({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={label}>
      <div className="overlay-card pop-in">{children}</div>
    </div>
  );
}
