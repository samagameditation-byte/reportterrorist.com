import { useTranslations } from "next-intl";
import {
  Scale,
  ShieldCheck,
  Eye,
  Heart,
  Building2,
  Globe,
  BookOpen,
  Monitor,
} from "lucide-react";

export default function AboutPage() {
  const t = useTranslations("about");

  const values = [
    { key: "value1", icon: Scale },
    { key: "value2", icon: ShieldCheck },
    { key: "value3", icon: Eye },
    { key: "value4", icon: Heart },
  ] as const;

  const authorities = [
    { key: "bka", icon: Building2 },
    { key: "europol", icon: Globe },
    { key: "jugendschutz", icon: BookOpen },
    { key: "platforms", icon: Monitor },
  ] as const;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h1 className="text-center text-2xl font-bold text-navy-900 sm:text-3xl">
          {t("title")}
        </h1>

        {/* Mission */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-navy-900">
            {t("mission")}
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            {t("missionText")}
          </p>
        </section>

        {/* How we work */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-navy-900">
            {t("howTitle")}
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">{t("howText")}</p>
        </section>

        {/* Values */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-navy-900">
            {t("valuesTitle")}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {values.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                <Icon className="h-7 w-7 text-navy-700" />
                <h3 className="mt-3 text-base font-semibold text-gray-900">
                  {t(`${key}Title`)}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {t(`${key}Desc`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Authorities */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-navy-900">
            {t("authoritiesTitle")}
          </h2>
          <p className="mt-2 text-gray-600">{t("authoritiesSubtitle")}</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {authorities.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                <Icon className="h-7 w-7 text-navy-700" />
                <h3 className="mt-3 text-base font-semibold text-gray-900">
                  {t(key)}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{t(`${key}Desc`)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
