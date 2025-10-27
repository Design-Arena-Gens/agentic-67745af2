export default function AuthLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-slate-100 px-4 py-10">
      <div className="w-full max-w-4xl rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-brand-500/20">
        {children}
      </div>
    </div>
  );
}
