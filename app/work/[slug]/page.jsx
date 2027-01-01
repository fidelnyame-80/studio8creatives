import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/constants/projects";
import { site, whatsappHref } from "@/constants/site";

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
      title: `${project.title} — ${site.name}`,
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

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a]">
      <Navbar />
      <main className="flex-1 text-[#ece7dc]">
        <section className="px-5 pb-12 pt-28 sm:px-8 lg:px-12 lg:pt-32">
          <Link
            href="/work"
            className="nav-wipe inline-block text-sm text-[#ece7dc]/70 transition-colors duration-150 hover:text-[#e11d13]"
          >
            ← All work
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="font-condensed text-[clamp(3.2rem,9vw,7.75rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.02em] lg:col-span-9">
              {project.title}
            </h1>
            <p className="font-display text-3xl italic text-[#e11d13] tabular-nums lg:col-span-3 lg:text-right">
              {project.year}
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-[#ece7dc]/20 py-5 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-[#ece7dc]/45">Client</dt>
              <dd className="mt-1 text-[#ece7dc]">{project.client}</dd>
            </div>
            <div>
              <dt className="text-[#ece7dc]/45">Discipline</dt>
              <dd className="mt-1 text-[#ece7dc]">{project.category}</dd>
            </div>
            <div>
              <dt className="text-[#ece7dc]/45">Timeline</dt>
              <dd className="mt-1 tabular-nums text-[#ece7dc]">
                {project.duration}
              </dd>
            </div>
            <div className="sm:text-right">
              <a
                href={whatsappHref(
                  `Hi ${site.name}, I saw ${project.title} and want to discuss a similar project.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-b border-[#e11d13] pb-0.5 font-medium text-[#ece7dc] transition-colors duration-150 hover:text-[#e11d13]"
              >
                Ask about similar work ↗
              </a>
            </div>
          </dl>

          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden bg-[#141414]">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="w-full bg-[#ece7dc] px-5 py-20 text-[#0a0a0a] sm:px-8 lg:px-12 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-7">
              <p className="text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-[#0a0a0a] sm:text-3xl">
                {project.summary}
              </p>

              <div className="border-t border-[#0a0a0a]/20 pt-8">
                <h2 className="font-display text-3xl italic text-[#0a0a0a]">
                  The brief
                </h2>
                <p className="mt-3 max-w-xl text-base leading-[1.65] text-[#565249]">
                  {project.challenge}
                </p>
              </div>

              <div className="border-t border-[#0a0a0a]/20 pt-8">
                <h2 className="font-display text-3xl italic text-[#0a0a0a]">
                  Direction
                </h2>
                <p className="mt-3 max-w-xl text-base leading-[1.65] text-[#565249]">
                  {project.approach}
                </p>
              </div>

              <div className="border-t border-[#0a0a0a]/20 pt-8">
                <h2 className="font-display text-3xl italic text-[#e11d13]">
                  Result
                </h2>
                <p className="mt-3 max-w-xl text-base leading-[1.65] text-[#0a0a0a]">
                  {project.outcome}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="border-t border-[#0a0a0a]/25 pt-6 lg:sticky lg:top-24">
                <h2 className="font-condensed text-xs font-bold uppercase tracking-[0.1em] text-[#565249]">
                  Deliverables
                </h2>
                <ul className="mt-5 divide-y divide-[#0a0a0a]/15 border-b border-[#0a0a0a]/15">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="py-3.5 text-sm font-medium text-[#0a0a0a]"
                    >
                      {item}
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
            className="grid border-t border-[#ece7dc]/15 bg-[#0a0a0a] sm:grid-cols-2"
          >
            {prev && (
              <Link
                href={`/work/${prev.slug}`}
                className="group border-b border-[#ece7dc]/15 px-5 py-12 transition-colors duration-150 hover:bg-[#121212] sm:border-b-0 sm:border-r sm:px-8 lg:px-12"
              >
                <span className="text-xs text-[#ece7dc]/50">← Previous</span>
                <span className="mt-3 block font-display text-3xl italic text-[#ece7dc] transition-colors duration-150 group-hover:text-[#e11d13] sm:text-4xl">
                  {prev.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                href={`/work/${next.slug}`}
                className="group px-5 py-12 text-right transition-colors duration-150 hover:bg-[#121212] sm:px-8 lg:px-12"
              >
                <span className="text-xs text-[#ece7dc]/50">Next →</span>
                <span className="mt-3 block font-display text-3xl italic text-[#ece7dc] transition-colors duration-150 group-hover:text-[#e11d13] sm:text-4xl">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>
        )}

        <ContactCTA compact />
      </main>
      <Footer />
    </div>
  );
}
