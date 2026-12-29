export function ErrorScreen() {
  return (
    <div className="min-h-screen w-full bg-[#020804] text-[#d6ffe6] flex flex-col items-center justify-center px-6 py-12 select-none font-mono">
      <div className="w-full max-w-xl flex flex-col items-center text-center space-y-6">
        <div className="w-full overflow-hidden rounded-md border border-emerald-500/25 shadow-[0_0_50px_-10px_rgba(16,185,129,0.28)]">
          <img
            src="/assets/error-screen.webp"
            alt="ERROR"
            className="w-full h-auto object-cover block"
          />
        </div>

        <div className="space-y-2.5">
          <p className="text-xs sm:text-sm tracking-[0.35em] uppercase text-emerald-400/90 font-semibold">
            HTTP 503 · Temporarily Unavailable
          </p>
          <p className="text-sm sm:text-base text-emerald-100/75 max-w-md mx-auto leading-relaxed">
            This website is currently offline pending account settlement. Please contact the site
            administrator to restore access.
          </p>
        </div>
      </div>
    </div>
  );
}
