import { ReactNode } from "react";

interface PageSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageSection({ id, eyebrow, title, description, children }: PageSectionProps) {
  return (
    <section id={id} className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow && <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">{eyebrow}</span>}
          <h2 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">{title}</h2>
          {description && <p className="mt-4 text-lg text-slate-600">{description}</p>}
        </div>
        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  );
}
