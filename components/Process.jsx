import { processSteps } from "@/constants/site";

export default function Process() {
  return (
    <section
      id="process"
      className="border-t border-white/[0.12] bg-[#121214] px-6 py-24 text-[#f2efe9] lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9382e]">
            Process
          </p>
          <h2 className="mt-4 text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-4xl">
            How a project moves from brief to launch.
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-[1.65] text-[#9c978e]">
            Fixed weekly milestones keep scope honest and reviews quick. Most
            websites and brand identities ship in three to six weeks.
          </p>
        </div>

        <ol className="divide-y divide-white/[0.12] border-y border-white/[0.12] lg:col-span-8">
          {processSteps.map((step) => (
            <li
              key={step.index}
              className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-6"
            >
              <div className="flex items-baseline gap-3 sm:col-span-3 sm:flex-col sm:gap-1">
                <span className="font-mono text-xs tabular-nums text-[#d9382e]">
                  {step.index}
                </span>
                <span className="font-mono text-[11px] uppercase tabular-nums tracking-[0.1em] text-[#6f6b64]">
                  {step.timing}
                </span>
              </div>

              <div className="sm:col-span-9">
                <h3 className="text-xl font-medium tracking-[-0.02em] text-[#f2efe9]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-[15px] leading-[1.65] text-[#9c978e]">
                  {step.description}
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f6b64]">
                  Deliverable: <span className="text-[#f2efe9]/80">{step.output}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
