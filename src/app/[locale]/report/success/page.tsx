"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function SuccessPage() {
  const t = useTranslations("success");
  const params = useSearchParams();
  const ref = params.get("ref") || "—";

  const steps = ["step1", "step2", "step3", "step4"] as const;

  return (
    <div className="bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>

        <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">
          {t("title")}
        </h1>
        <p className="mt-3 text-gray-600">{t("description")}</p>

        <div className="mt-6 inline-block rounded-lg bg-navy-50 px-6 py-3">
          <p className="text-sm text-gray-500">{t("refLabel")}</p>
          <p className="text-lg font-mono font-bold text-navy-900">{ref}</p>
        </div>

        <div className="mt-10 rounded-xl bg-white p-6 text-left shadow-sm ring-1 ring-gray-200">
          <h2 className="text-base font-semibold text-navy-900">
            {t("whatNext")}
          </h2>
          <ol className="mt-4 space-y-3">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-gray-600">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-100 text-xs font-semibold text-navy-800">
                  {i + 1}
                </span>
                {t(step)}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/report"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            {t("newReport")}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            {t("backHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}
