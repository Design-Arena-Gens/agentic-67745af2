import Link from "next/link";

const footerLinks = [
  {
    title: "Product",
    items: [
      { name: "Features", href: "/features" },
      { name: "Pricing", href: "/pricing" },
      { name: "Security", href: "/features#security" }
    ]
  },
  {
    title: "Company",
    items: [
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Legal", href: "/features#legal" }
    ]
  },
  {
    title: "Resources",
    items: [
      { name: "Docs", href: "/developer" },
      { name: "Support", href: "/contact" },
      { name: "API", href: "/developer" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-content-center rounded-xl bg-brand-600 text-white font-semibold">
              PS
            </span>
            <div>
              <p className="font-semibold text-lg">PaySure</p>
              <p className="text-xs text-slate-500">Trusted B2B Payments + Smart Accounting</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            PaySure unifies accounting, payment guarantees, and legal escalation into a single B2B operating system.
          </p>
        </div>
        {footerLinks.map(column => (
          <div key={column.title}>
            <h4 className="font-semibold text-slate-700">{column.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              {column.items.map(item => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-brand-600">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200 bg-slate-100/60 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} PaySure Technologies. All rights reserved.
      </div>
    </footer>
  );
}
