import { useTranslations } from "next-intl";
import { ReportForm } from "@/components/ReportForm";
import { Shield } from "lucide-react";

export default function ReportPage() {
  const t = useTranslations("report");

  return (
    <div className="bg-gray-50 py-12 sm:py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <Shield className="h-6 w-6 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-sm text-gray-600">{t("subtitle")}</p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:p-8">
          <ReportForm />
        </div>
      </div>
    </div>
  );
}
