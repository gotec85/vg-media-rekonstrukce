import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Ochrana osobních údajů - VG Media",
  description: "Jak VG Media zpracovává osobní údaje z kontaktního formuláře a při správě reklamních účtů klientů.",
  path: "/ochrana-osobnich-udaju",
});

type PolicySection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  closing?: string[];
};

const LAST_UPDATED = "3. 12. 2026";

const sections: PolicySection[] = [
  {
    heading: "Kdo vaše údaje zpracovává",
    paragraphs: [
      "Správcem osobních údajů je Martin Gottvald, který podniká pod značkou VG Media (dále jen „my“). S dotazy k osobním údajům se na nás můžete kdykoliv obrátit na e-mailu info@vgmedia.cz.",
    ],
  },
  {
    heading: "Kontaktní formulář",
    paragraphs: [
      "Když nám pošlete zprávu přes kontaktní formulář, zpracováváme tyto údaje:",
    ],
    items: [
      "jméno,",
      "e-mail,",
      "telefon, pokud ho vyplníte,",
      "obsah zprávy a případné další údaje, které do ní sami napíšete.",
    ],
  },
  {
    heading: "Proč údaje zpracováváme",
    paragraphs: [
      "Údaje z formuláře používáme jen k tomu, abychom vám mohli odpovědět, probrat váš projekt a případně připravit nabídku. Právním základem je jednání o smlouvě na vaši žádost (čl. 6 odst. 1 písm. b) GDPR) a náš oprávněný zájem odpovídat na dotazy, které nám pošlete (čl. 6 odst. 1 písm. f) GDPR).",
      "Údaje nepoužíváme k rozesílání newsletterů ani je neprodáváme.",
    ],
  },
  {
    heading: "Jak dlouho údaje uchováváme",
    paragraphs: [
      "Údaje uchováváme po dobu nezbytnou k vyřízení vaší poptávky. Pokud z ní nevznikne spolupráce, smažeme je nejpozději do 1 roku. Pokud spolupráce vznikne, uchováváme je po dobu jejího trvání a dále jen v rozsahu, který vyžadují zákony (například účetní a daňové předpisy).",
    ],
  },
  {
    heading: "Komu údaje předáváme",
    paragraphs: [
      "K provozu webu a doručení zprávy z formuláře využíváme tyto zpracovatele:",
    ],
    items: [
      "Vercel Inc. (hosting webu),",
      "Resend (doručení zprávy z formuláře na náš e-mail).",
    ],
  },
  {
    heading: "Předání mimo EU",
    paragraphs: [
      "Uvedení zpracovatelé sídlí v USA. Předání údajů probíhá na základě rámce EU-US Data Privacy Framework nebo standardních smluvních doložek schválených Evropskou komisí.",
    ],
  },
  {
    heading: "Cookies a měření návštěvnosti",
    paragraphs: [
      "Web aktuálně nepoužívá analytické ani marketingové cookies a nespouští žádné měřicí skripty třetích stran.",
    ],
  },
  {
    heading: "Správa reklamních účtů klientů (Meta aplikace)",
    paragraphs: [
      "Pro správu reklamních kampaní klientů na platformě Meta (Facebook, Instagram) používáme interní aplikaci VG MEDIA API NEW (App ID 1673360010603671), která přistupuje k Meta Marketing API. Pracuje jen s účty, ke kterým nám klienti udělili přístup, a zpracovává zejména:",
    ],
    items: [
      "údaje o reklamních účtech, kampaních, sadách reklam a reklamách,",
      "výkonnostní a reportingové metriky (zobrazení, prokliky, útrata, konverze apod.),",
      "údaje o produktových katalozích u katalogových kampaní,",
      "identifikátory stránek a Instagram účtů propojených s reklamními účty.",
    ],
    closing: [
      "Data používáme výhradně k analýze a optimalizaci kampaní, k jejich vytváření a správě se souhlasem klienta a k reportingu výsledků. Aplikace nezpracovává osobní údaje koncových zákazníků klientů nad rámec agregovaných reklamních dat z Meta Marketing API. Data nesdílíme s dalšími třetími stranami a neprodáváme je. Přístupové tokeny jsou uložené zabezpečeně a přístup k nim mají jen pověření pracovníci VG Media. Data uchováváme po dobu spolupráce s klientem a dále jen po dobu nutnou ke splnění smluvních a zákonných povinností.",
    ],
  },
  {
    heading: "Vaše práva",
    paragraphs: [
      "Máte právo požadovat přístup ke svým údajům, jejich opravu nebo výmaz, omezení zpracování, přenositelnost údajů a máte právo vznést námitku proti zpracování založenému na oprávněném zájmu. Stačí napsat na info@vgmedia.cz.",
      "Pokud se domníváte, že s vašimi údaji nezacházíme správně, můžete podat stížnost u Úřadu pro ochranu osobních údajů (www.uoou.gov.cz).",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-20 pt-12">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Ochrana osobních údajů</h1>
      <p className="mt-4 text-sm text-zinc-400">Poslední aktualizace: {LAST_UPDATED}</p>

      <div className="mt-12 space-y-10">
        {sections.map((section, i) => (
          <section key={i}>
            <h2 className="text-2xl font-bold text-zinc-900">{section.heading}</h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs?.map((paragraph, j) => (
                <p key={j} className="text-base leading-7 text-zinc-600">
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className="list-disc space-y-1 pl-6 text-base leading-7 text-zinc-600">
                  {section.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              )}
              {section.closing?.map((paragraph, j) => (
                <p key={j} className="text-base leading-7 text-zinc-600">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Link
        href="/kontakt"
        className="mt-16 inline-block text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
      >
        ← Zpět na kontakt
      </Link>
    </div>
  );
}
