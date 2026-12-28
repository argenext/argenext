import { HelpFilm } from "@/components/HelpFilm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { legalPaths } from "@/lib/legal";
import { CONTACT_EMAIL, type Language } from "@/lib/site";
import { HELP_LANGUAGES, helpAlternates, helpLanguages, helpTexts, type HelpLanguage, type HelpTopic } from "@/lib/zivmo-help";
import s from "./help.module.css";

const MANAGE = "https://play.google.com/store/account/subscriptions";
const REFUND = "https://support.google.com/googleplay/answer/2479637";

const mail = (subject: string, body?: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

/** Help for the Zivmo app. Works without scripts. */
export function HelpPage({ lang }: { lang: HelpLanguage }) {
  const t = helpTexts[lang];
  // The site around the page and the legal pages exist in English and Turkish.
  const site: Language = lang === "tr" ? "tr" : "en";
  const { purchases, data } = t;
  return (
    <>
      <div lang={site}>
        <SiteHeader lang={site} paths={{ en: helpAlternates.en, tr: helpAlternates.tr }} />
      </div>
      <main id="content" className={s.page}>
        <h1>Zivmo: {t.help}</h1>
        <nav className={s.languages} aria-label="Language">
          {helpLanguages.map((code) => (
            // Plain links: the languages have separate root layouts, so the page loads in full.
            <a key={code} href={helpAlternates[code]} hrefLang={code} lang={code} aria-current={code === lang ? "page" : undefined}>
              {HELP_LANGUAGES[code]}
            </a>
          ))}
        </nav>
        {t.topics.map((topic) => <Topic key={topic.id} topic={topic} />)}
        <section id="cancel" className={s.text}>
          <h2>{purchases.title}</h2>
          <Steps steps={purchases.steps} />
          {purchases.notes.map((note) => <p key={note}>{note}</p>)}
          <ul className={s.links}>
            <li><a href={MANAGE}>{purchases.manage}</a></li>
            <li><a href={REFUND}>{purchases.refund}</a></li>
          </ul>
          <h3 id="withdraw">{purchases.withdraw.title}</h3>
          <p>{purchases.withdraw.text}</p>
          <ul className={s.links}>
            <li><a href={mail(`Zivmo: ${purchases.withdraw.title}`, purchases.withdraw.mail)}>{purchases.withdraw.title}</a></li>
          </ul>
        </section>
        <section id="data" className={s.text}>
          <h2>{data.title}</h2>
          {data.facts.map((fact) => <p key={fact}>{fact}</p>)}
          <ul className={s.links}>
            <li><a href={legalPaths("zivmo", "privacy")[site]} hrefLang={site}>{data.policy}</a></li>
            <li><a href={legalPaths("zivmo", "terms")[site]} hrefLang={site}>{data.terms}</a></li>
            <li><a href={mail("Zivmo")}>{data.write}: {CONTACT_EMAIL}</a></li>
          </ul>
        </section>
      </main>
      <div lang={site}>
        <SiteFooter lang={site} />
      </div>
    </>
  );
}

function Topic({ topic }: { topic: HelpTopic }) {
  return (
    <section id={topic.id} className={s.topic}>
      <HelpFilm src={`/zivmo/help-films/${topic.film}`} title={topic.title} />
      <div>
        <h2>{topic.title}</h2>
        {topic.premium && <p className={s.premium}>Zivmo Premium</p>}
        <Steps steps={topic.steps} />
        {topic.notes?.map((note) => <p key={note}>{note}</p>)}
        {topic.more && (
          <>
            <h3>{topic.more.title}</h3>
            {topic.more.facts.map((fact) => (
              <p key={fact.title}><strong>{fact.title}</strong><br />{fact.text}</p>
            ))}
          </>
        )}
      </div>
    </section>
  );
}

function Steps({ steps }: { steps: string[] }) {
  return <ol className={s.steps}>{steps.map((step) => <li key={step}>{step}</li>)}</ol>;
}
