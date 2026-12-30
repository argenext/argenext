import Image from "next/image";
import Link from "next/link";
import { HelpFilm } from "@/components/HelpFilm";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { appsText, productText } from "@/content/common";
import { products } from "@/content/products";
import { appOf, apps, productPath, productPaths, type ProductSlug } from "@/data/apps";
import { COMPANY, SITE_URL, type Language } from "@/lib/site";
import s from "./product.module.css";

const CATEGORY: Record<ProductSlug, string> = { zivmo: "MultimediaApplication", "zivmo-remote": "UtilitiesApplication" };

export function ProductPage({ product, lang }: { product: ProductSlug; lang: Language }) {
  const app = appOf(product);
  const text = products[product][lang];
  const t = productText[lang];
  const name = app.name[lang];
  const screen = `/apps/${product}-${lang}.webp`;
  const path = (page: Parameters<typeof productPath>[1]) => productPath(product, page, lang);
  return (
    <>
      <JsonLd
        data={{
          "@type": "MobileApplication",
          name,
          alternateName: Object.values(app.name).filter((other) => other !== name),
          description: text.description,
          url: `${SITE_URL}${path("")}`,
          image: `${SITE_URL}${app.icon}`,
          screenshot: `${SITE_URL}${screen}`,
          operatingSystem: "Android 7.0 or later",
          applicationCategory: CATEGORY[product],
          creativeWorkStatus: appsText[lang].status[app.status],
          isAccessibleForFree: true,
          featureList: text.does.map((item) => `${item.name}: ${item.text}`),
          downloadUrl: app.googlePlay,
          softwareHelp: { "@type": "WebPage", url: `${SITE_URL}${path("help")}` },
          publisher: { "@type": "Organization", name: COMPANY, url: SITE_URL },
        }}
      />
      <SiteHeader lang={lang} paths={productPaths(product, "")} />
      <main id="content" className={s.page}>
        <div className={s.top}>
          <div>
            <Image className={s.icon} src={app.icon} alt="" width={72} height={72} unoptimized />
            <h1>{name}</h1>
            <p className={s.lead}>{text.lead}</p>
            <p>{text.status}</p>
            <p className={s.links}>
              {app.googlePlay && <a href={app.googlePlay}>Google Play</a>}
              {app.appStore && <a href={app.appStore}>App Store</a>}
              <Link href={path("faq")}>{t.faq}</Link>
              {/* Plain link: help has more languages, so its root layout can be another one. */}
              <a href={path("help")}>{appsText[lang].help}</a>
            </p>
          </div>
          <div className={s.phone}>
            <Image src={screen} alt={`${name}: ${t.screen[product]}`} width={594} height={product === "zivmo" ? 1285 : 1287} unoptimized priority />
          </div>
        </div>

        <section className={s.split}>
          <h2>{t.does}</h2>
          <div className={s.items}>
            {text.does.map((item) => <p key={item.name}><strong>{item.name}.</strong> {item.text}</p>)}
          </div>
        </section>

        <section className={s.split}>
          <h2>{text.how.title}</h2>
          <div className={s.how}>
            <HelpFilm src={`/${product}/help-films/${text.how.film}`} title={text.how.title} />
            <ol>{text.how.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          </div>
        </section>

        {text.facts.map((fact) => (
          <section key={fact.title} className={s.split}>
            <h2>{fact.title}</h2>
            <div>{fact.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          </section>
        ))}

        <section className={s.split}>
          <h2>{t.more}</h2>
          <ul>
            <li><Link href={path("faq")}>{t.faq}</Link></li>
            <li><a href={path("help")}>{appsText[lang].help}</a></li>
            <li><Link href={path("privacy")}>{appsText[lang].privacy}</Link></li>
            <li><Link href={path("terms")}>{appsText[lang].terms}</Link></li>
            {apps.filter((other) => other.slug !== product).map((other) => (
              <li key={other.slug}><Link href={productPath(other.slug, "", lang)}>{other.name[lang]}</Link></li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
