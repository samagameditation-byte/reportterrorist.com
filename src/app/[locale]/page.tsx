import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  Shield,
  ArrowRight,
  Megaphone,
  Users,
  Flame,
  Banknote,
  Crosshair,
  Network,
  CheckCircle,
  Lock,
} from "lucide-react";

export default function HomePage() {
  const t = useTranslations();

  const categories = [
    { key: "propaganda", icon: Megaphone },
    { key: "recruitment", icon: Users },
    { key: "glorification", icon: Flame },
    { key: "funding", icon: Banknote },
    { key: "threats", icon: Crosshair },
    { key: "networks", icon: Network },
  ] as const;

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90">
              <Shield className="h-4 w-4" />
              ReportTerrorist.com
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {t("hero.title")}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300 sm:text-xl">
              {t("hero.subtitle")}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/report"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-colors hover:bg-red-700"
              >
                {t("hero.cta")}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/10"
              >
                {t("hero.learnMore")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-navy-900">
            {t("landing.howItWorks")}
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {(["step1", "step2", "step3"] as const).map((step) => (
              <div
                key={step}
                className="rounded-xl bg-white p-8 shadow-sm ring-1 ring-gray-200"
              >
                <h3 className="text-lg font-semibold text-navy-900">
                  {t(`landing.${step}Title`)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {t(`landing.${step}Desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What can be reported */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-navy-900">
            {t("landing.whatWeReport")}
          </h2>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(({ key, icon: Icon }) => (
              <div key={key} className="rounded-xl border border-gray-200 p-6">
                <Icon className="h-8 w-8 text-navy-700" />
                <h3 className="mt-4 text-base font-semibold text-gray-900">
                  {t(`landing.${key}`)}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {t(`landing.${key}Desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Not what we are */}
      <section className="bg-navy-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
              <Lock className="h-8 w-8 text-navy-700" />
              <h3 className="mt-4 text-lg font-semibold text-navy-900">
                {t("landing.trusted")}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {t("landing.trustedDesc")}
              </p>
            </div>
            <div className="rounded-xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
              <CheckCircle className="h-8 w-8 text-navy-700" />
              <h3 className="mt-4 text-lg font-semibold text-navy-900">
                {t("landing.notWhat")}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {t("landing.notWhatDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-950 py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-2xl font-bold sm:text-3xl">{t("hero.title")}</h2>
          <p className="mt-4 text-gray-300">{t("hero.subtitle")}</p>
          <Link
            href="/report"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-red-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-colors hover:bg-red-700"
          >
            {t("hero.cta")}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
