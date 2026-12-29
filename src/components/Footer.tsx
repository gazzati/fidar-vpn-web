import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#111111]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-white/56 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 Fid. Простой доступ через Telegram-бот.</p>
        <div className="flex flex-wrap items-center gap-4">
          <a href="/rules" className="transition hover:text-white">Правила</a>
          <a href="/privacy" className="transition hover:text-white">Конфиденциальность</a>
          <a href="/terms" className="transition hover:text-white">Соглашение</a>
          <a
            href={siteConfig.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-white"
          >
            {siteConfig.telegramHandle}
          </a>
          <a href={siteConfig.domain} className="transition hover:text-white">
            {siteConfig.domain.replace("https://", "")}
          </a>
        </div>
      </div>
    </footer>
  );
}
