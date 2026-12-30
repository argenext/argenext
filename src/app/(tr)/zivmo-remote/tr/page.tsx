import { ProductPage } from "@/components/ProductPage";
import { productMetadata } from "@/lib/product";

export const metadata = productMetadata("zivmo-remote", "tr");

export default function Page() {
  return <ProductPage product="zivmo-remote" lang="tr" />;
}
