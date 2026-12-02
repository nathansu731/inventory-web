export const LogosSection = () => (
  <section aria-label="Supported sales files" className="w-full border-y bg-muted/30 py-10">
    <div className="container flex flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4">
      <p className="text-sm text-muted-foreground">Import your sales history from</p>
      {["Xero invoices", "MYOB AccountRight Item Sales", "Sales CSV"].map((source) => (
        <span key={source} className="text-base font-semibold">{source}</span>
      ))}
    </div>
  </section>
);
