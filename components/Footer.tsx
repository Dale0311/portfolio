function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-foreground/10 bg-[#1B1815]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[40px_40px] animate-[rain_50s_linear_infinite]" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Dale Cabarle
        </p>

        <p className="font-mono text-xs text-muted-foreground">
          Built for useful work.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
