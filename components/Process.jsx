import { processSteps } from "@/constants/site";

export default function Process() {
  return (
    <section
      id="process"
      className="w-full bg-[#080808] px-5 py-20 text-[#edeae0] sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mb-14 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-[0.88] tracking-[-0.05em]">
          Four{" "}
          <span className="font-display font-normal normal-case italic tracking-[-0.02em] text-[#e12617]">
            weeks
          </span>{" "}
          to six.
        </h2>
        <p className="max-w-sm text-sm leading-[1.55] text-[#edeae0]/65">
          Weekly drops. Written scope on day one. You speak straight to the
          designers and engineers shipping the files.
        </p>
      </div>

      <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {processSteps.map((step, idx) => (
          <li
            key={step.index}
            className={`relative border-t border-[#edeae0]/25 pt-6 ${
              idx % 2 === 1 ? "lg:mt-14" : ""
            }`}
          >
            <span
              aria-hidden="true"
              className="stroke-numeral block font-display text-[5.5rem] italic leading-[0.82] tabular-nums"
            >
              {idx + 1}
            </span>
            <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-[#edeae0]">
              {step.title}
            </h3>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.06em] text-[#e12617] tabular-nums">
              {step.timing}
            </p>
            <p className="mt-4 text-sm leading-[1.6] text-[#edeae0]/65">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
