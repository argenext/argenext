import { ProductPage } from "@/components/ProductPage";
import { productMetadata } from "@/lib/product";

export const metadata = productMetadata("zivmo-remote", "en");

export default function Page() {
  return <ProductPage product="zivmo-remote" lang="en" />;
}
