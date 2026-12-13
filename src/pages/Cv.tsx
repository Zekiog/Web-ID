import { ArrowUpRight, Printer } from "lucide-react";
import { container, kicker } from "../lib/classes";
import { usePageTitle } from "../lib/usePageTitle";
import "./Cv.css";

const experience = [
  {
    date: "Feb 2026",
    title: "Language quality & annotation",
    organisation: "RWS and Outlier · Project assignments",
    text: "I label errors in multilingual content and explain how each decision follows the project guidelines.",
  },
  {
    date: "Dec 2024",
    title: "AI quality rater",
    organisation: "Mindy Support · Freelance",
    text: "I compare answers for accuracy, safety and clarity across more than 15 domains. When I rank one answer above another, I cite the wording that made the difference.",
  },
  {
    date: "Nov 2021",
    title: "Norwegian–Turkish interpreter & translator",
    organisation: "Tolkenett · Freelance",
    text: "I interpret conversations and translate documents in legal, medical and business settings. I check specialist terms and clarify ambiguous wording with the speaker.",
  },
];

const languages = [
  ["Turkish", "Native"],
  ["Kurdish", "Native"],
  ["Norwegian", "Fluent"],
  ["English", "Fluent"],
  ["Swedish", "Conversational"],
  ["German", "Conversational"],
  ["Arabic", "Basic spoken"],
];

const projects = [
  {
    name: "Localisation demo",
    repo: "Zekk-s/ai-localization-demo",
    detail: "FastAPI · Vite",
    summary: "A translation interface with a mock provider for testing the flow without sending text to an external service.",
  },
  {
    name: "Media pipeline",
    repo: "Zekiog/media-pipeline",
    detail: "Python · FFmpeg",
    summary: "Local tools that turn speech into timed subtitles and extract printed text from images for review.",
  },
  {
    name: "Z3K approval checks",
    repo: "Zekiog/z3k-approval-gate-case-study",
    detail: "Rust · Case study",
    summary: "Three unit tests show how a proposed file change is previewed, checked against policy and blocked if denied.",
  },
];

const heading = "font-display text-4xl tracking-tight";
const link = "inline-flex items-center gap-1 underline decoration-primary/50 underline-offset-4 hover:text-primary";

export default function Cv() {
  usePageTitle("Mehmet Zeki Oguz | Language quality & AI evaluation | CV");

  return (
    <main className={`cv ${container} pb-20 pt-28 md:pt-36`}>
      <header id="profile" className="grid gap-8 pb-12 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div>
          <p className={kicker}>Curriculum vitae · Norway · Remote</p>
          <h1 className="mt-6 font-display text-[clamp(2.6rem,6.2vw,5.4rem)] leading-none tracking-[-0.045em]">
            Mehmet Zeki Oguz
          </h1>
          <p className="mt-2 text-xl text-primary md:text-2xl">Language quality &amp; AI evaluation</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-on-surface-variant">
            I work across Norwegian, Turkish and English. As an interpreter, I listen for the
            small shifts in meaning that can change a decision. I bring the same attention to
            translations, AI responses and the tools I build to review them.
          </p>
        </div>
        <address id="contact" className="flex flex-col items-start gap-3 border-l border-primary/50 pl-6 not-italic lg:justify-center">
          <p className={kicker}>Contact</p>
          <a className={link} href="mailto:zeki@multilingual.no">zeki@multilingual.no</a>
          <a className={link} href="tel:+4745546080">+47 455 46 080</a>
          <div className="flex gap-5">
            <a className={link} href="https://github.com/Zekiog">GitHub <ArrowUpRight size={15} /></a>
            <a className={link} href="https://www.linkedin.com/in/zekiogz/">LinkedIn <ArrowUpRight size={15} /></a>
          </div>
          <button type="button" onClick={() => window.print()} className="mt-2 inline-flex min-h-11 items-center gap-2 border border-outline px-4 text-sm hover:bg-surface-container print:hidden">
            <Printer size={16} /> Print / Save PDF
          </button>
        </address>
      </header>

      <div className="cv-columns grid gap-12 border-t border-outline-variant py-12 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <section id="experience">
          <h2 className={heading}>Experience</h2>
          <ol className="mt-7 space-y-8">
            {experience.map(({ date, title, organisation, text }) => (
              <li key={title} className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-5">
                <p className="pt-1 text-sm text-primary">From {date}</p>
                <div>
                  <h3 className="font-display text-2xl leading-tight">{title}</h3>
                  <p className="mt-1 text-sm text-primary">{organisation}</p>
                  <p className="mt-2 leading-relaxed text-on-surface-variant">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <div>
          <section id="languages">
            <h2 className={heading}>Languages</h2>
            <dl className="mt-5 divide-y divide-outline-variant">
              {languages.map(([name, level]) => (
                <div key={name} className="flex items-baseline justify-between gap-2 py-2">
                  <dt>{name}</dt>
                  <dd className="text-sm text-primary">{level}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="credentials" className="mt-9">
            <h2 className={heading}>Training</h2>
            <p className="mt-4">Front-end web development certificate · 2024</p>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
              Evaluation training at Mindy Support covered safety, visual content, translation and proofreading.
            </p>
          </section>
        </div>
      </div>

      <section id="projects" className="border-t border-outline-variant pt-12">
        <h2 className={heading}>Selected projects</h2>
        <ul className="mt-7 grid gap-6 md:grid-cols-3">
          {projects.map(({ name, repo, detail, summary }) => (
            <li key={repo} className="border-t border-primary/60 pt-5">
              <p className={kicker}>{detail}</p>
              <h3 className="mt-3 font-display text-2xl">
                <a className="flex items-center justify-between gap-2 hover:text-primary" href={`https://github.com/${repo}`} aria-label={`${name} on GitHub`}>
                  {name} <ArrowUpRight className="shrink-0 text-primary" size={20} />
                </a>
              </h3>
              <p className="mt-2 leading-relaxed text-on-surface-variant">{summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
