import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { productText } from "@/content/common";
import { products, type Answer } from "@/content/products";
import { appOf, productPath, productPaths, type ProductSlug } from "@/data/apps";
import { CONTACT_EMAIL, type Language } from "@/lib/site";
import s from "./product.module.css";

/** Questions as people ask them, each with a whole answer. Nothing is folded away: people and machines read the same page. */
export function FaqPage({ product, lang }: { product: ProductSlug; lang: Language }) {
  const { faq } = products[product][lang];
  const t = productText[lang];
  const name = appOf(product).name[lang];
  return (
    <>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer.join(" ") },
          })),
        }}
      />
      <SiteHeader lang={lang} paths={productPaths(product, "faq")} />
      <main id="content" className={s.page}>
        <h1>{name}: {t.faq}</h1>
        <p className={s.links}><Link href={productPath(product, "", lang)}>{t.about(name)}</Link></p>
        {faq.map((item) => (
          <section key={item.id} id={item.id} className={s.split}>
            <h2>{item.question}</h2>
            <div>
              {item.answer.map((p) => <p key={p}>{p}</p>)}
              {item.link && <p><a href={linkOf(item.link, lang)}>{item.link.label}</a></p>}
            </div>
          </section>
        ))}
        <section className={s.split}>
          <h2>{t.other}</h2>
          <p><a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(name)}`}>{CONTACT_EMAIL}</a></p>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}

const linkOf = (link: NonNullable<Answer["link"]>, lang: Language) =>
  `${productPath(link.product, link.page ?? "", lang)}${link.hash ? `#${link.hash}` : ""}`;
