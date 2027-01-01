export default function PageHeader({ title, italicWord, description }) {
  return (
    <section className="w-full border-b border-[#edeae0]/20 bg-[#080808] px-5 pb-12 pt-14 text-[#edeae0] sm:px-8 sm:pb-16 sm:pt-20 lg:px-12 lg:pt-24">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="text-[clamp(3rem,9.5vw,7.5rem)] font-black uppercase leading-[0.86] tracking-[-0.055em] lg:col-span-8">
          {title}
          {italicWord && (
            <>
              {" "}
              <span className="font-display font-normal normal-case italic tracking-[-0.025em] text-[#e12617]">
                {italicWord}
              </span>
            </>
          )}
        </h1>

        {description && (
          <p className="max-w-sm text-sm leading-[1.6] text-[#edeae0]/70 sm:text-[15px] lg:col-span-4 lg:justify-self-end">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
