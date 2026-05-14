import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Shield } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="border-t border-gray-200 bg-navy-950 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-white" />
              <span className="text-base font-bold text-white">
                Report<span className="text-red-400">Terrorist</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-gray-400">{t("tagline")}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              {t("links")}
            </h3>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/" as const, label: nav("home") },
                { href: "/report" as const, label: nav("report") },
                { href: "/faq" as const, label: nav("faq") },
                { href: "/about" as const, label: nav("about") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              {t("legal")}
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/legal"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  {nav("legal")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} ReportTerrorist.com. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
