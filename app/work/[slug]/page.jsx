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

  return (
    <div className="flex min-h-screen flex-col bg-[#080808]">
      <Navbar />
      <main className="flex-1 text-[#edeae0]">
        <section className="px-5 pb-12 pt-10 sm:px-8 lg:px-12 lg:pt-16">
          <Link
            href="/work"
            className="inline-block border-b border-[#edeae0]/30 pb-0.5 text-sm text-[#edeae0]/70 transition-colors duration-150 hover:border-[#e12617] hover:text-[#e12617]"
          >
            ← All work
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-[clamp(3rem,9vw,7.25rem)] font-black uppercase leading-[0.86] tracking-[-0.055em] lg:col-span-9">
              {project.title}
            </h1>
            <p className="font-display text-3xl italic text-[#e12617] tabular-nums lg:col-span-3 lg:text-right">
              {project.year}
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-[#edeae0]/20 py-5 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-[#edeae0]/45">Client</dt>
              <dd className="mt-1 text-[#edeae0]">{project.client}</dd>
            </div>
            <div>
              <dt className="text-[#edeae0]/45">Discipline</dt>
              <dd className="mt-1 text-[#edeae0]">{project.category}</dd>
            </div>
            <div>
              <dt className="text-[#edeae0]/45">Timeline</dt>
              <dd className="mt-1 tabular-nums text-[#edeae0]">
                {project.duration}
              </dd>
            </div>
            <div className="sm:text-right">
              <a
                href={whatsappHref(
                  `Hi Studio8 Creatives, I saw ${project.title} and want to discuss a similar project.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-b border-[#e12617] pb-0.5 font-medium text-[#edeae0] transition-colors duration-150 hover:text-[#e12617]"
              >
                Ask about similar work ↗
              </a>
            </div>
          </dl>

          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden bg-[#111111]">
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

        {/* Raw bone editorial reading band */}
        <section className="w-full bg-[#edeae0] px-5 py-20 text-[#080808] sm:px-8 lg:px-12 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-7">
              <p className="text-2xl font-medium leading-[1.3] tracking-[-0.025em] text-[#080808] sm:text-3xl">
                {project.summary}
              </p>

              <div className="border-t border-[#080808]/20 pt-8">
                <h2 className="font-display text-3xl italic text-[#080808]">
                  The brief
                </h2>
                <p className="mt-3 max-w-xl text-base leading-[1.65] text-[#55524b]">
                  {project.challenge}
                </p>
              </div>

              <div className="border-t border-[#080808]/20 pt-8">
                <h2 className="font-display text-3xl italic text-[#080808]">
                  Direction
                </h2>
                <p className="mt-3 max-w-xl text-base leading-[1.65] text-[#55524b]">
                  {project.approach}
                </p>
              </div>

              <div className="border-t border-[#080808]/20 pt-8">
                <h2 className="font-display text-3xl italic text-[#e12617]">
                  Result
                </h2>
                <p className="mt-3 max-w-xl text-base leading-[1.65] text-[#080808]">
                  {project.outcome}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="border-t border-[#080808]/25 pt-6 lg:sticky lg:top-20">
                <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-[#55524b]">
                  Deliverables
                </h2>
                <ul className="mt-5 divide-y divide-[#080808]/15 border-b border-[#080808]/15">
                  {project.deliverables.map((item) => (
                    <li key={item} className="py-3.5 text-sm font-medium text-[#080808]">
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
            className="grid border-t border-[#edeae0]/15 bg-[#080808] sm:grid-cols-2"
          >
            {prev && (
              <Link
                href={`/work/${prev.slug}`}
                className="group border-b border-[#edeae0]/15 px-5 py-12 transition-colors duration-150 hover:bg-[#111111] sm:border-b-0 sm:border-r sm:px-8 lg:px-12"
              >
                <span className="text-xs text-[#edeae0]/50">← Previous</span>
                <span className="mt-3 block font-display text-3xl italic text-[#edeae0] transition-colors duration-150 group-hover:text-[#e12617] sm:text-4xl">
                  {prev.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                href={`/work/${next.slug}`}
                className="group px-5 py-12 text-right transition-colors duration-150 hover:bg-[#111111] sm:px-8 lg:px-12"
              >
                <span className="text-xs text-[#edeae0]/50">Next →</span>
                <span className="mt-3 block font-display text-3xl italic text-[#edeae0] transition-colors duration-150 group-hover:text-[#e12617] sm:text-4xl">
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
