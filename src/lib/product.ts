import type { Metadata } from "next";
import { productText } from "@/content/common";
import { products } from "@/content/products";
import { appOf, productPaths, type ProductSlug } from "@/data/apps";
import { pageMetadata } from "@/lib/metadata";
import { COMPANY, type Language } from "@/lib/site";

export function productMetadata(product: ProductSlug, lang: Language): Metadata {
  const { metaTitle, description } = products[product][lang];
  return pageMetadata({
    lang,
    paths: productPaths(product, ""),
    title: `${metaTitle} | ${COMPANY}`,
    description,
    image: `og-${product}`,
  });
}

export function faqMetadata(product: ProductSlug, lang: Language): Metadata {
  return pageMetadata({
    lang,
    paths: productPaths(product, "faq"),
    title: `${appOf(product).name[lang]}: ${productText[lang].faq} | ${COMPANY}`,
    description: products[product][lang].faqDescription,
    type: "article",
    image: `og-${product}`,
  });
}
