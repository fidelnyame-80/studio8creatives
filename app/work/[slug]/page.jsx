import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/constants/projects";
import { whatsappHref } from "@/constants/site";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Studio8 Creatives`,
      description: project.summary,
      images: [{ url: project.image, alt: project.alt }],
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  const metaItems = [
    { label: "Client", value: project.client },
    { label: "Discipline", value: project.category },
    { label: "Duration", value: project.duration, tabular: true },
    { label: "Year", value: project.year, tabular: true },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0b0c]">
      <Navbar />
      <main className="flex-1 text-[#f2efe9]">
        <section className="px-6 pb-12 pt-12 lg:px-10 lg:pt-16">
          <div className="mx-auto max-w-7xl">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9c978e] transition-colors duration-150 hover:text-[#f2efe9]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to all work
            </Link>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9382e]">
                  Case Study <span className="tabular-nums">{project.index}</span>
                </p>
                <h1 className="mt-4 text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
                  {project.title}
                </h1>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <a
                  href={whatsappHref(
                    `Hi Studio8 Creatives, I saw the ${project.title} case study and want to discuss something similar.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-white/[0.2] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2efe9] transition-colors duration-150 hover:border-[#d9382e] hover:bg-[#d9382e]"
                >
                  Discuss a similar brief
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-white/[0.12] py-6 sm:grid-cols-4">
              {metaItems.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6b64]">
                    {item.label}
                  </dt>
                  <dd
                    className={`mt-1.5 text-sm text-[#f2efe9] ${
                      item.tabular ? "tabular-nums" : ""
                    }`}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-white/[0.12] bg-[#121214]">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                priority
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="px-6 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6f6b64]">
                  01 · Summary
                </p>
                <p className="mt-4 text-xl leading-[1.55] tracking-[-0.015em] text-[#f2efe9]">
                  {project.summary}
                </p>
              </div>

              <div className="border-t border-white/[0.12] pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6f6b64]">
                  02 · The Problem
                </p>
                <p className="mt-4 text-base leading-[1.7] text-[#9c978e]">
                  {project.challenge}
                </p>
              </div>

              <div className="border-t border-white/[0.12] pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6f6b64]">
                  03 · Approach
                </p>
                <p className="mt-4 text-base leading-[1.7] text-[#9c978e]">
                  {project.approach}
                </p>
              </div>

              <div className="border-t border-white/[0.12] pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9382e]">
                  04 · Outcome
                </p>
                <p className="mt-4 text-base leading-[1.7] text-[#f2efe9]">
                  {project.outcome}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="border-t border-white/[0.12] pt-6 lg:sticky lg:top-24">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6f6b64]">
                  Deliverables
                </p>
                <ul className="mt-5 divide-y divide-white/[0.1] border-b border-white/[0.1]">
                  {project.deliverables.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-4 py-3.5 text-sm text-[#f2efe9]"
                    >
                      <span className="font-mono text-[10px] tabular-nums text-[#6f6b64]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {(prev || next) && (
          <nav
            aria-label="Adjacent projects"
            className="border-t border-white/[0.12] px-6 py-12 lg:px-10"
          >
            <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2">
              {prev && (
                <Link
                  href={`/work/${prev.slug}`}
                  className="group flex flex-col justify-between border border-white/[0.12] p-6 transition-colors duration-150 hover:bg-[#121214]"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6b64]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous project
                  </span>
                  <span className="mt-4 text-xl font-medium tracking-[-0.02em] text-[#f2efe9] group-hover:text-[#d9382e]">
                    {prev.title}
                  </span>
                </Link>
              )}

              {next && (
                <Link
                  href={`/work/${next.slug}`}
                  className="group flex flex-col items-end justify-between border border-white/[0.12] p-6 text-right transition-colors duration-150 hover:bg-[#121214]"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6b64]">
                    Next project
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-xl font-medium tracking-[-0.02em] text-[#f2efe9] group-hover:text-[#d9382e]">
                    {next.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        )}

        <ContactCTA compact />
      </main>
      <Footer />
    </div>
  );
}
