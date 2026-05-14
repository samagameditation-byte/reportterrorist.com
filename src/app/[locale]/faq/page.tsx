import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

const QUESTIONS = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"] as const;

export default function FaqPage() {
  const t = useTranslations("faq");

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-gray-600">{t("subtitle")}</p>
        </div>

        <div className="space-y-6">
          {QUESTIONS.map((q) => (
            <div
              key={q}
              className="rounded-xl border border-gray-200 bg-white p-6"
            >
              <h2 className="text-base font-semibold text-navy-900">
                {t(q)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {t(q.replace("q", "a") as `a${typeof q extends `q${infer N}` ? N : never}`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/report"
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-red-700"
          >
            {t("title") === "FAQ" ? "Report Now" : "Jetzt melden"}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
