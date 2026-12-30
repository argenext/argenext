import Link from "next/link";
import { AppList } from "@/components/AppList";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { home } from "@/content/home";
import { COMPANY, CONTACT_EMAIL, LEGAL_ADDRESS, LEGAL_NAME, PATHS, SITE_URL, type Language } from "@/lib/site";
import { AreaPicker, AreaRoot, AreaStage } from "./Areas";
import { IntegrationScreen, InvoiceScreen, PhoneScreen, ReportScreen, RequestsScreen, VisitsScreen } from "./Screens";
import s from "./home.module.css";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY,
  legalName: LEGAL_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  email: CONTACT_EMAIL,
  foundingDate: "2024",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cevizli Mah. Zuhal Cad. A Blok No: 46 İç Kapı No: 50",
    postalCode: "34846",
    addressLocality: "Maltepe",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
};

export function Home({ lang }: { lang: Language }) {
  const t = home[lang];
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.mailSubject)}`;

  return (
    <AreaRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <div className={s.bar}><SiteHeader lang={lang} paths={PATHS.home} /></div>

      <main id="content">
        <section className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.title}>{t.title}</h1>
            <div className={s.columns}>
              <div className={s.intro}>
                <div>
                  <p className={s.lead}>{t.lead}</p>
                  <p><a className={s.cta} href={mail}>{t.cta}</a></p>
                </div>
                <AreaPicker areas={t.areas} label={t.areasLabel} />
              </div>
              <AreaStage
                areas={t.areas}
                note={t.sampleNote}
                screens={[
                  <RequestsScreen key="requests" lang={lang} />,
                  <VisitsScreen key="visits" lang={lang} />,
                  <IntegrationScreen key="integration" lang={lang} />,
                  <InvoiceScreen key="invoice" lang={lang} />,
                  <ReportScreen key="report" lang={lang} />,
                ]}
                phone={<PhoneScreen lang={lang} />}
              />
            </div>
          </div>
        </section>

        <section id={t.ids.services} className={`${s.wrap} ${s.section} ${s.split}`}>
          <h2>{t.services.title}</h2>
          <div className={s.services}>
            {t.services.items.map((item) => (
              <p key={item.name}><strong>{item.name}.</strong> {item.text}</p>
            ))}
          </div>
        </section>

        <section id={t.ids.consulting} className={`${s.wrap} ${s.section}`}>
          <h2>{t.consulting.title}</h2>
          <p className={s.sectionIntro}>{t.consulting.intro}</p>
          <ul className={s.engagements}>
            {t.consulting.items.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <p className={s.output}>{item.output}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${s.wrap} ${s.section} ${s.last}`}>
          <h2>{t.method.title}</h2>
          <ol className={s.steps}>
            {t.method.steps.map((step, i) => (
              <li key={step.name}><h3>{i + 1}. {step.name}</h3><p>{step.text}</p></li>
            ))}
          </ol>
        </section>

        <section className={s.company}>
          <div className={s.wrap}>
            <h2>{t.company.title}</h2>
            <div className={s.companyText}>{t.company.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </section>

        <section id={t.ids.products} className={`${s.wrap} ${s.products} ${s.split}`}>
          <div>
            <h2>{t.products.title}</h2>
            <p className={s.productsIntro}>{t.products.intro}</p>
          </div>
          <div>
            <AppList lang={lang} limit={3} />
            <p><Link className={s.all} href={PATHS.apps[lang]}>{t.products.all}</Link></p>
          </div>
        </section>

        <section id={t.ids.contact} className={s.contact}>
          <div className={s.wrap}>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.text}</p>
            <a className={s.mail} href={mail}>{CONTACT_EMAIL}</a>
            <h3>{t.contact.details}</h3>
            <dl className={s.details}>
              <div><dt>{t.contact.legalName}</dt><dd lang="tr">{LEGAL_NAME}</dd></div>
              <div><dt>{t.contact.address}</dt><dd lang="tr">{LEGAL_ADDRESS}</dd></div>
              <div><dt>{t.contact.chamber}</dt><dd><a href="https://www.ito.org.tr">{t.contact.chamberName}</a></dd></div>
            </dl>
          </div>
        </section>
      </main>
      <div className={s.foot}><SiteFooter lang={lang} /></div>
    </AreaRoot>
  );
}
