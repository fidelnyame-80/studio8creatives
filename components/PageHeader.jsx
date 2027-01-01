export default function PageHeader({ title, italicWord, description }) {
  return (
    <section className="editorial-grain w-full border-b border-[#ece7dc]/15 bg-[#0a0a0a] px-5 pb-14 pt-28 text-[#ece7dc] sm:px-8 sm:pb-16 sm:pt-32 lg:px-12 lg:pt-36">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="font-condensed text-[clamp(3.2rem,9.5vw,8rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.02em] lg:col-span-8">
          {title}
          {italicWord && (
            <>
              {" "}
              <span className="font-display font-normal lowercase italic tracking-[-0.015em] text-[#e11d13]">
                {italicWord}
              </span>
            </>
          )}
        </h1>

        {description && (
          <p className="max-w-sm text-sm leading-[1.6] text-[#ece7dc]/70 sm:text-[15px] lg:col-span-4 lg:justify-self-end">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
