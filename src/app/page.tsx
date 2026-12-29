import Image from "next/image";
import { ArrowUpRight, Check, ChevronRight, ShieldCheck, Smartphone, Zap } from "lucide-react";

import { siteConfig } from "@/lib/site";

const steps = [
  {
    number: "01",
    title: "Откройте бота",
    text: "Запустите @fidar_vpn_bot — регистрация занимает несколько секунд.",
  },
  {
    number: "02",
    title: "Получите доступ",
    text: "Активируйте бесплатный период и выберите нужный срок подписки.",
  },
  {
    number: "03",
    title: "Подключите устройства",
    text: "Бот проведёт вас по шагам и поможет добавить VPN на нужное устройство.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Приватнее в сети",
    text: "Защищённое соединение для повседневных задач, поездок и публичных сетей.",
  },
  {
    icon: Zap,
    title: "Без лимита трафика",
    text: "Смотрите, работайте и общайтесь без подсчёта гигабайт.",
  },
  {
    icon: Smartphone,
    title: "До 5 устройств",
    text: "Одна подписка для телефона, компьютера, планшета и телевизора.",
  },
];

const platforms = ["iOS", "Android", "macOS", "Windows", "Android TV"];

export default function HomePage() {
  return (
    <div className="relative">
      <section className="hero relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-6 sm:px-6 lg:px-8 lg:pb-28">
          <nav className="flex items-center justify-between border-b border-white/10 py-5">
            <a href="#top" className="inline-flex items-center gap-3 text-lg font-semibold tracking-tight text-white">
              <Image src="/logo.jpg" alt="" width={42} height={42} className="h-10 w-10 rounded-full object-cover" />
              <span>Fid VPN</span>
            </a>
            <a href="#how" className="hidden text-sm text-white/60 transition hover:text-white sm:inline-flex sm:items-center sm:gap-1">
              Как подключиться <ChevronRight className="h-4 w-4" />
            </a>
          </nav>

          <div id="top" className="grid items-center gap-12 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-24">
            <div className="hero-reveal relative z-10 max-w-xl">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f0ab00]/30 bg-[#f0ab00]/10 px-4 py-2 text-sm text-[#ffd978]">
                <span className="h-2 w-2 rounded-full bg-[#f0ab00] shadow-[0_0_16px_#f0ab00]" />
                10 дней бесплатно
              </p>
              <h1 className="max-w-2xl text-5xl font-semibold leading-[0.94] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
                Свободный интернет начинается с Fid VPN.
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-8 text-white/65 sm:text-xl">
                Быстрый VPN с понятным подключением через Telegram. Запустите бота, следуйте подсказкам — остальное уже настроено.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={siteConfig.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#f0ab00] px-7 py-4 text-base font-semibold text-black shadow-[0_12px_40px_rgba(240,171,0,0.2)] transition hover:bg-[#ffbf2f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd978]"
                >
                  Подключить VPN <ArrowUpRight className="h-5 w-5" />
                </a>
                <span className="text-sm text-white/45">Без сложных настроек</span>
              </div>
            </div>

            <div className="hero-delay relative z-10 mx-auto w-full max-w-[34rem]">
              <div className="hero-orbit absolute -inset-10 rounded-full" />
              <div className="hero-orbit hero-orbit-secondary absolute -inset-3 rounded-full" />
              <div className="hero-logo-frame relative mx-auto aspect-square max-w-[30rem] overflow-hidden rounded-[2.8rem] border border-[#f0ab00]/35 bg-[#080706] shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
                <Image
                  src="/logo.jpg"
                  alt="Логотип Fid VPN"
                  width={1254}
                  height={1254}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="hero-badge absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-[#f0ab00]/25 bg-[#21180d]/95 px-5 py-3 shadow-2xl backdrop-blur-md">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f0ab00] text-black"><Check className="h-4 w-4" /></div>
                <span className="text-sm font-medium text-white">VPN через Telegram</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="section-kicker">Зачем Fid VPN</p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">Всё важное — без лишнего.</h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-white/50">Один сервис для повседневной защиты, работы и доступа к привычным сайтам.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article key={title} className="benefit-card group">
              <div className="mb-12 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f0ab00]/12 text-[#f0ab00] transition group-hover:bg-[#f0ab00] group-hover:text-black"><Icon className="h-6 w-6" /></div>
              <h3 className="text-xl font-medium text-white">{title}</h3>
              <p className="mt-3 leading-7 text-white/50">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="border-y border-white/8 bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-28">
          <div>
            <p className="section-kicker">Как начать</p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight text-white sm:text-5xl">Три шага до подключения.</h2>
            <p className="mt-5 max-w-sm text-lg leading-8 text-white/50">Никаких длинных инструкций и ручной настройки серверов.</p>
          </div>
          <div className="space-y-3">
            {steps.map((step) => (
              <div key={step.number} className="step-row">
                <span className="step-number">{step.number}</span>
                <div><h3 className="text-lg font-medium text-white">{step.title}</h3><p className="mt-1 leading-7 text-white/50">{step.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="section-kicker">Поддерживаемые устройства</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">Одна подписка — ваши привычные экраны.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/50">Подключайте до 5 устройств одновременно: от смартфона до домашнего телевизора.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {platforms.map((platform) => <span key={platform} className="platform-pill">{platform}</span>)}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
            <Image src="/image.jpg" alt="Fid VPN — надёжный и приватный интернет" width={1672} height={941} className="h-auto w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="cta-panel">
          <div><p className="section-kicker text-[#ffd978]">Попробуйте бесплатно</p><h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">Ваш интернет. Ваши правила.</h2></div>
          <a href={siteConfig.telegramUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-black transition hover:bg-[#ffd978]">Открыть бота <ArrowUpRight className="h-5 w-5" /></a>
        </div>
      </section>
    </div>
  );
}
