import { HelpFilm } from "@/components/HelpFilm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { productPaths, type ProductSlug } from "@/data/apps";
import { CONTACT_EMAIL, type Language } from "@/lib/site";
import {
  HELP_LANGUAGES,
  helpAlternates,
  helpLanguages,
  helpName,
  helpTexts,
  type HelpLanguage,
  type HelpTopic,
} from "@/lib/help";
import s from "./help.module.css";

const STORES = [
  {
    name: "Google Play",
    manage: "https://play.google.com/store/account/subscriptions",
    refund: "https://support.google.com/googleplay/answer/2479637",
  },
  { name: "App Store", manage: "https://apps.apple.com/account/subscriptions", refund: "https://reportaproblem.apple.com" },
];

const mail = (subject: string, body?: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

/** Help for an app, in the languages of the app. Works without scripts. */
export function HelpPage({ product, lang }: { product: ProductSlug; lang: HelpLanguage }) {
  const t = helpTexts[product][lang];
  const name = helpName(product, lang);
  const alternates = helpAlternates(product);
  // The site around the page and the legal pages exist in English and Turkish.
  const site: Language = lang === "tr" ? "tr" : "en";
  const { purchases, data } = t;
  return (
    <>
      <div lang={site}>
        <SiteHeader lang={site} paths={{ en: alternates.en, tr: alternates.tr }} />
      </div>
      <main id="content" className={s.page}>
        <h1>{name}: {t.help}</h1>
        <nav className={s.languages} aria-label="Language">
          {helpLanguages.map((code) => (
            // Plain links: the languages have separate root layouts, so the page loads in full.
            <a key={code} href={alternates[code]} hrefLang={code} lang={code} aria-current={code === lang ? "page" : undefined}>
              {HELP_LANGUAGES[code]}
            </a>
          ))}
        </nav>
        {t.topics.map((topic) => <Topic key={topic.id} topic={topic} product={product} name={name} />)}
        <section id="cancel" className={s.text}>
          <h2>{purchases.title}</h2>
          <Steps steps={purchases.steps.map((step) => step.replace("{store}", STORES.map((store) => store.name).join(" / ")))} />
          {purchases.notes.map((note) => <p key={note}>{note}</p>)}
          <ul className={s.links}>
            {STORES.map((store) => <li key={store.name}><a href={store.manage}>{store.name}: {purchases.manage}</a></li>)}
            {STORES.map((store) => <li key={store.name}><a href={store.refund}>{store.name}: {purchases.refund}</a></li>)}
          </ul>
          <h3 id="withdraw">{purchases.withdraw.title}</h3>
          <p>{purchases.withdraw.text}</p>
          <ul className={s.links}>
            <li><a href={mail(`${name}: ${purchases.withdraw.title}`, purchases.withdraw.mail)}>{purchases.withdraw.title}</a></li>
          </ul>
        </section>
        <section id="data" className={s.text}>
          <h2>{data.title}</h2>
          {data.facts.map((fact) => <p key={fact}>{fact}</p>)}
          <ul className={s.links}>
            <li><a href={productPaths(product, "privacy")[site]} hrefLang={site}>{data.policy}</a></li>
            <li><a href={productPaths(product, "terms")[site]} hrefLang={site}>{data.terms}</a></li>
            <li><a href={mail(name)}>{data.write}: {CONTACT_EMAIL}</a></li>
          </ul>
        </section>
      </main>
      <div lang={site}>
        <SiteFooter lang={site} />
      </div>
    </>
  );
}

function Topic({ topic, product, name }: { topic: HelpTopic; product: ProductSlug; name: string }) {
  return (
    <section id={topic.id} className={topic.film ? s.topic : s.text}>
      {topic.film && <HelpFilm src={`/${product}/help-films/${topic.film}`} title={topic.title} />}
      <div>
        <h2>{topic.title}</h2>
        {topic.premium && <p className={s.premium}>{name} Premium</p>}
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
