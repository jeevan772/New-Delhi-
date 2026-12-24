export default function Loading() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-5 bg-[#0B0B0C] px-6 text-center">
      <div className="relative flex h-28 w-28 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-[#DFB775]/20 border-t-[#DFB775]" />
        <img
          src="/icons/icon-192.png"
          alt="THE LOOKS Salon by Sandeep Kamboj"
          width={92}
          height={92}
          className="h-[92px] w-[92px] rounded-full object-cover"
        />
      </div>
      <div className="space-y-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.36em] text-[#DFB775]/80">
          SALON BY SANDEEP KAMBOJ
        </p>
        <p className="font-display text-lg font-bold tracking-[0.26em] text-[#DFB775] sm:text-2xl">
          THE LOOKS
        </p>
      </div>
    </div>
  );
}
