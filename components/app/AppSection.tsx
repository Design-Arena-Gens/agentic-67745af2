import { ReactNode } from "react";

interface AppSectionProps {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function AppSection({ id, title, description, children }: AppSectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600">{id.toUpperCase()}</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900">{title}</h2>
        <p className="mt-2 text-sm text-slate-600">{description}</p>
      </header>
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}
