export interface Report {
  id: string;
  reference: string;
  platform: string;
  contentUrl: string;
  profileUrl: string;
  category: string;
  description: string;
  screenshotUrls: string[];
  anonymous: boolean;
  firstName?: string;
  lastName?: string;
  email?: string;
  country: string;
  createdAt: string;
}

interface Authority {
  name: string;
  email: string;
  countries: string[];
  description: string;
}

const AUTHORITIES: Authority[] = [
  {
    name: "BKA — Bundeskriminalamt",
    email: "hinweis@bka.bund.de",
    countries: ["countryDE"],
    description:
      "Zentralstelle der deutschen Polizei für Terrorismusbekämpfung",
  },
  {
    name: "BVT — Bundesamt für Verfassungsschutz und Terrorismusbekämpfung",
    email: "bvt@bmi.gv.at",
    countries: ["countryAT"],
    description: "Österreichischer Inlandsnachrichtendienst",
  },
  {
    name: "fedpol — Bundesamt für Polizei",
    email: "info@fedpol.admin.ch",
    countries: ["countryCH"],
    description: "Schweizer Bundespolizei",
  },
  {
    name: "Europol — EU Internet Referral Unit",
    email: "eu-iru@europol.europa.eu",
    countries: [
      "countryDE",
      "countryAT",
      "countryCH",
      "countryGB",
      "countryUS",
      "countryOther",
    ],
    description: "EU-Behörde zur Bekämpfung terroristischer Online-Inhalte",
  },
  {
    name: "jugendschutz.net",
    email: "hotline@jugendschutz.net",
    countries: ["countryDE", "countryAT"],
    description:
      "Kompetenzzentrum für Jugendschutz im Internet (Bund und Länder)",
  },
];

const PLATFORM_REPORT_URLS: Record<string, string> = {
  instagram: "https://help.instagram.com/contact/723586364339719",
  facebook: "https://www.facebook.com/help/report/violent-dangerous-orgs",
  tiktok: "https://www.tiktok.com/legal/report/terrorism",
  twitter: "https://help.twitter.com/en/rules-and-policies/violent-threats-glorification",
  youtube: "https://support.google.com/youtube/answer/2802027",
  telegram: "https://telegram.org/faq#q-there-39s-illegal-content-on-telegram-how-do-i-take-it-down",
};

export function getAuthoritiesForReport(report: Report): Authority[] {
  return AUTHORITIES.filter((auth) => auth.countries.includes(report.country));
}

export function getPlatformReportUrl(platform: string): string | undefined {
  return PLATFORM_REPORT_URLS[platform];
}

export function formatReportForAuthority(report: Report): string {
  const lines = [
    "═══════════════════════════════════════════════════",
    "MELDUNG ÜBER EXTREMISTISCHEN ONLINE-INHALT",
    "ReportTerrorist.com — Automatische Weiterleitung",
    "═══════════════════════════════════════════════════",
    "",
    `Referenznummer: ${report.reference}`,
    `Eingangsdatum:  ${new Date(report.createdAt).toLocaleString("de-DE")}`,
    "",
    "── GEMELDETER INHALT ──────────────────────────────",
    "",
    `Plattform:    ${report.platform}`,
    `Inhalt-Link:  ${report.contentUrl}`,
    `Profil-Link:  ${report.profileUrl}`,
    `Kategorie:    ${report.category}`,
    "",
    "Beschreibung:",
    report.description,
    "",
  ];

  if (report.screenshotUrls.length > 0) {
    lines.push("── SCREENSHOTS ────────────────────────────────────", "");
    report.screenshotUrls.forEach((url, i) => {
      lines.push(`Screenshot ${i + 1}: ${url}`);
    });
    lines.push("");
  }

  lines.push("── MELDENDE PERSON ────────────────────────────────", "");
  if (report.anonymous) {
    lines.push("Anonym gemeldet.");
  } else {
    lines.push(`Name:  ${report.firstName} ${report.lastName}`);
    lines.push(`E-Mail: ${report.email}`);
  }
  lines.push(`Land:   ${report.country}`);

  lines.push(
    "",
    "═══════════════════════════════════════════════════",
    "Diese Meldung wurde automatisch über ReportTerrorist.com",
    "generiert und weitergeleitet. Die meldende Person hat",
    "bestätigt, dass die Meldung nach bestem Wissen und",
    "Gewissen erfolgt.",
    "═══════════════════════════════════════════════════"
  );

  return lines.join("\n");
}

export function formatReportSubject(report: Report): string {
  return `[ReportTerrorist.com] Meldung ${report.reference} — ${report.category} auf ${report.platform}`;
}
