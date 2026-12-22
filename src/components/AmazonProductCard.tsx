import AmazonButton from "@/components/AmazonButton";
import type { FeaturedAmazonProduct } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  articleSlug,
  cluster,
}: {
  product: FeaturedAmazonProduct;
  articleSlug?: string;
  cluster?: string;
}) {
  return (
    <aside className="bakery-card spot my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5dccf] bg-[#161412] px-5 py-3 text-white">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#d98a3c]">
          {product.badge}
        </span>
        <span className="font-mono text-[10px] text-[#e5dccf]/80">
          Amazon España &amp; USA/LatAm
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-display text-lg font-extrabold text-[#161412] sm:text-xl">
          {product.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#62584d]">{product.subtitle}</p>
        <ul className="mt-4 grid gap-2 text-xs text-[#231f1b] sm:grid-cols-3">
          {product.features.map((f) => (
            <li key={f} className="rounded-xl border border-[#e5dccf] bg-[#faf6f0] p-3 leading-snug">
              <span className="font-bold text-[#4c7c44]">✓ </span>
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5dccf] pt-4">
          <AmazonButton
            queryES={product.queryES}
            queryUS={product.queryUS}
            asinES={product.asinES}
            asinUS={product.asinUS}
            label={product.ctaLabel}
            articleSlug={articleSlug}
            productTitle={product.title}
            cluster={cluster}
          />
          <span className="font-mono text-[10px] text-[#62584d]">
            Enlace de afiliado · Sin coste extra
          </span>
        </div>
      </div>
    </aside>
  );
}
