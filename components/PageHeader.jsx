export default function PageHeader({ eyebrow, title, description, meta }) {
  return (
    <section className="border-b border-white/[0.12] bg-[#0b0b0c] px-6 pb-14 pt-16 text-[#f2efe9] lg:px-10 lg:pb-16 lg:pt-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9382e]">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-base leading-[1.65] text-[#9c978e] sm:text-[17px]">
              {description}
            </p>
          )}
        </div>

        {meta && (
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6f6b64] lg:col-span-4 lg:text-right">
            {meta}
          </div>
        )}
      </div>
    </section>
  );
}
