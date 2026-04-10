import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/lib/site";

const steps = [
  "Откройте Telegram-бота @fidar_vpn_bot.",
  "Следуйте коротким подсказкам внутри бота.",
  "Подключитесь на телефоне или компьютере.",
];

export default function HomePage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-12 h-80 w-80 -translate-x-1/2 rounded-full bg-[#f0ab00]/12 blur-3xl" />
        <div className="absolute right-0 top-28 h-72 w-72 rounded-full bg-white/6 blur-3xl" />
        <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 py-12 sm:px-6 md:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
          <div className="hero-delay relative z-10 order-2 lg:order-1">
            <div className="relative mx-auto max-w-xl lg:mx-0">
              <div className="absolute -inset-6 rounded-[2.8rem] bg-[#f0ab00]/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.4rem] border border-[rgba(245,241,234,0.1)] bg-[#201f1d] p-3 shadow-[0_40px_100px_rgba(0,0,0,0.45)]">
                <Image
                  src="/image.jpg"
                  alt="Fidar bear mark"
                  width={1280}
                  height={1280}
                  priority
                  className="h-auto w-full rounded-[1.8rem] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="hero-reveal relative z-10 order-1 lg:order-2">
            <h1 className="max-w-3xl font-['Avenir_Next','Manrope','Segoe_UI',sans-serif] text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              VPN через Telegram.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/68 sm:text-xl">
              Простой доступ без лишнего. Все подключение происходит через
              Telegram-бота.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={siteConfig.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#f0ab00] px-8 py-4 text-lg font-medium text-black transition hover:bg-[#ffbf2f] sm:px-10 sm:py-5 sm:text-xl"
              >
                Открыть @fidar_vpn_bot
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>

          </div>
        </div>
      </section>

      <section
        id="how"
        className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#ffd978]/76">
            Как подключиться
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Три простых шага.
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-8 text-white/62">
            Остальное внутри Telegram.
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={step}
              className="flex items-start gap-4 rounded-[1.75rem] border border-[rgba(245,241,234,0.08)] bg-[rgba(255,255,255,0.04)] p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0ab00] text-sm font-semibold text-black">
                0{index + 1}
              </div>
              <p className="pt-1 text-lg leading-7 text-white/72">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
