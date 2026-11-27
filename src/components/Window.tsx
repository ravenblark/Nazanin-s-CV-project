import type { ReactNode } from 'react';

type WindowTone = 'lilac' | 'mint' | 'blush';

export function AppWindow({ title, tone = 'lilac', children }: {
  title: string;
  tone?: WindowTone;
  children: ReactNode;
}) {
  return (
    <section className={'window window--' + tone}>
      <div className="titlebar">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <h2 dir="auto">{title}</h2>
      </div>
      <div className="window-content">{children}</div>
    </section>
  );
}

export function SingleWindow({ title, tone, children, wide = false }: {
  title: string;
  tone?: WindowTone;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={wide ? 'single-window single-window--wide' : 'single-window'}>
      <h1 className="sr-only">{title}</h1>
      <AppWindow title={title} tone={tone}>{children}</AppWindow>
    </div>
  );
}
