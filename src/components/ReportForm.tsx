"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useState, useRef } from "react";
import { Upload, X, AlertTriangle, Loader2 } from "lucide-react";

const PLATFORMS = [
  "instagram",
  "facebook",
  "tiktok",
  "twitter",
  "youtube",
  "telegram",
  "other",
] as const;

const CATEGORIES = [
  "catPropaganda",
  "catRecruitment",
  "catGlorification",
  "catFunding",
  "catThreats",
  "catNetworks",
  "catOther",
] as const;

const COUNTRIES = [
  "countryDE",
  "countryAT",
  "countryCH",
  "countryGB",
  "countryUS",
  "countryOther",
] as const;

const MAX_FILES = 3;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];

export function ReportForm() {
  const t = useTranslations("report");
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [anonymous, setAnonymous] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [consent, setConsent] = useState(false);

  function addFiles(newFiles: FileList | null) {
    if (!newFiles) return;
    const valid = Array.from(newFiles).filter(
      (f) => ACCEPTED_TYPES.includes(f.type) && f.size <= MAX_FILE_SIZE
    );
    setFiles((prev) => [...prev, ...valid].slice(0, MAX_FILES));
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const form = new FormData(e.currentTarget);
      files.forEach((file) => form.append("screenshots", file));
      form.set("anonymous", String(anonymous));

      const res = await fetch("/api/report", { method: "POST", body: form });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Submission failed");

      router.push(`/report/success?ref=${data.reference}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/20";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";
  const helpClass = "mt-1 text-xs text-gray-500";
  const sectionClass = "space-y-5";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Platform & Content */}
      <fieldset className={sectionClass}>
        <legend className="text-base font-semibold text-navy-900">
          {t("platformSection")}
        </legend>

        <div>
          <label htmlFor="platform" className={labelClass}>
            {t("platform")} <span className="text-red-500">*</span>
          </label>
          <select id="platform" name="platform" required className={inputClass}>
            <option value="">{t("platformPlaceholder")}</option>
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>
                {t(p)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contentUrl" className={labelClass}>
            {t("contentUrl")} <span className="text-red-500">*</span>
          </label>
          <input
            id="contentUrl"
            name="contentUrl"
            type="url"
            required
            placeholder={t("contentUrlPlaceholder")}
            className={inputClass}
          />
          <p className={helpClass}>{t("contentUrlHelp")}</p>
        </div>

        <div>
          <label htmlFor="profileUrl" className={labelClass}>
            {t("profileUrl")} <span className="text-red-500">*</span>
          </label>
          <input
            id="profileUrl"
            name="profileUrl"
            type="url"
            required
            placeholder={t("profileUrlPlaceholder")}
            className={inputClass}
          />
          <p className={helpClass}>{t("profileUrlHelp")}</p>
        </div>
      </fieldset>

      {/* Category & Description */}
      <fieldset className={sectionClass}>
        <legend className="text-base font-semibold text-navy-900">
          {t("categorySection")}
        </legend>

        <div>
          <label htmlFor="category" className={labelClass}>
            {t("category")} <span className="text-red-500">*</span>
          </label>
          <select id="category" name="category" required className={inputClass}>
            <option value="">{t("categoryPlaceholder")}</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {t(c)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>
            {t("description")} <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            required
            maxLength={2000}
            rows={5}
            placeholder={t("descriptionPlaceholder")}
            className={inputClass + " resize-y"}
          />
          <p className={helpClass}>{t("descriptionHelp")}</p>
        </div>
      </fieldset>

      {/* Screenshots */}
      <fieldset className={sectionClass}>
        <legend className="text-base font-semibold text-navy-900">
          {t("screenshotSection")}
        </legend>

        <div>
          <label className={labelClass}>{t("screenshots")}</label>
          <p className="mb-3 text-xs text-gray-500">{t("screenshotsHelp")}</p>

          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addFiles(e.dataTransfer.files);
            }}
            className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-gray-300 px-6 py-8 transition-colors hover:border-navy-400 hover:bg-navy-50/50"
          >
            <Upload className="mb-2 h-8 w-8 text-gray-400" />
            <p className="text-sm font-medium text-gray-600">
              {t("screenshotsDrag")}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {t("screenshotsFormats")}
            </p>
          </div>

          <input
            ref={fileRef}
            type="file"
            accept=".png,.jpg,.jpeg,.webp"
            multiple
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />

          {files.length > 0 && (
            <div className="mt-3 space-y-2">
              {files.map((file, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-md bg-gray-50 px-3 py-2"
                >
                  <span className="truncate text-sm text-gray-700">
                    {file.name}{" "}
                    <span className="text-gray-400">
                      ({(file.size / 1024 / 1024).toFixed(1)} MB)
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    className="ml-2 rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </fieldset>

      {/* Identity */}
      <fieldset className={sectionClass}>
        <legend className="text-base font-semibold text-navy-900">
          {t("identitySection")}
        </legend>

        <div className="flex items-center gap-3">
          <input
            id="anonymous"
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-navy-600 focus:ring-navy-500"
          />
          <label htmlFor="anonymous" className="text-sm font-medium text-gray-700">
            {t("anonymous")}
          </label>
        </div>

        {anonymous && (
          <div className="flex items-start gap-2 rounded-md bg-amber-50 px-4 py-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <p className="text-sm text-amber-800">{t("anonymousWarning")}</p>
          </div>
        )}

        {!anonymous && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className={labelClass}>
                  {t("firstName")} <span className="text-red-500">*</span>
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required={!anonymous}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="lastName" className={labelClass}>
                  {t("lastName")} <span className="text-red-500">*</span>
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required={!anonymous}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                {t("email")} <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required={!anonymous}
                className={inputClass}
              />
              <p className={helpClass}>{t("emailHelp")}</p>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="country" className={labelClass}>
            {t("country")} <span className="text-red-500">*</span>
          </label>
          <select id="country" name="country" required className={inputClass}>
            <option value="">{t("countryPlaceholder")}</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {t(c)}
              </option>
            ))}
          </select>
        </div>
      </fieldset>

      {/* Consent & Submit */}
      <div className="space-y-4 border-t border-gray-200 pt-6">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            required
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-navy-600 focus:ring-navy-500"
          />
          <label htmlFor="consent" className="text-sm text-gray-700">
            {t("consent")}
          </label>
        </div>

        {error && (
          <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting || !consent}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              {t("submitting")}
            </>
          ) : (
            t("submit")
          )}
        </button>
      </div>
    </form>
  );
}
