import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="min-h-[100dvh] bg-[#0B0B0C] px-5 py-16 text-[#F5F2EB]">
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#DFB775]/25 bg-[#141416] p-6">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#DFB775]">THE LOOKS — SALON BY SANDEEP KAMBOJ</p>
        <h1 className="mt-3 text-3xl font-bold">Admin</h1>
        <p className="mt-3 text-sm text-[#CFC8BA]">
          The booking API is active. Configure environment credentials to enable remote booking persistence and authenticated management.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href="/api/health" className="inline-block rounded-lg bg-[#DFB775] px-4 py-2 text-sm font-semibold text-[#0B0B0C]">
            Check API health
          </Link>
          <Link href="/" className="inline-block rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-[#F5F2EB] hover:border-[#DFB775]">
            Back to site
          </Link>
        </div>
      </div>
    </main>
  );
}
