import { useTranslations } from "next-intl";

export default function LegalPage() {
  const t = useTranslations("legal");

  const privacySections = [
    "datenschutz1",
    "datenschutz2",
    "datenschutz3",
    "datenschutz4",
    "datenschutz5",
    "datenschutz6",
  ] as const;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-center text-2xl font-bold text-navy-900 sm:text-3xl">
          {t("title")}
        </h1>

        {/* Impressum */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-navy-900">
            {t("impressum")}
          </h2>
          <p className="mt-4 text-gray-600">{t("impressumContent")}</p>
        </section>

        {/* Datenschutz */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-navy-900">
            {t("datenschutz")}
          </h2>
          <p className="mt-4 text-gray-600">{t("datenschutzIntro")}</p>
          <div className="mt-6 space-y-6">
            {privacySections.map((section) => (
              <div key={section}>
                <h3 className="text-base font-semibold text-gray-900">
                  {t(`${section}Title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {t(`${section}Text`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Nutzungsbedingungen */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-navy-900">
            {t("nutzung")}
          </h2>
          <p className="mt-4 text-gray-600">{t("nutzungContent")}</p>
        </section>
      </div>
    </div>
  );
}
