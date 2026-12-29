import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { siteConfig } from "@/lib/site";

export interface LegalSection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export default function LegalPage({
  title,
  updated = "29 декабря 2026 года",
  intro,
  sections,
}: {
  title: string;
  updated?: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <article className="mx-auto max-w-4xl px-5 pb-20 pt-8 sm:px-6 lg:px-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white">
        <ArrowLeft className="h-4 w-4" /> На главную
      </Link>
      <header className="legal-header legal-header-edge mt-10 rounded-[2rem] p-7 sm:p-10">
        <p className="section-kicker">Fid VPN</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-white/65">{intro}</p>
        <p className="mt-6 text-sm text-white/40">Актуально на {updated}</p>
      </header>
      <div className="legal-content mt-8">
        {sections.map((section, index) => (
          <section key={section.title} className="legal-section">
            <span className="legal-index">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </div>
          </section>
        ))}
      </div>
      <aside className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-5 text-sm leading-6 text-white/55">
        Вопросы по работе сервиса? Напишите в <a className="text-[#ffd978] hover:underline" href={siteConfig.telegramUrl}>службу поддержки Fid VPN в Telegram</a>.
      </aside>
    </article>
  );
}
