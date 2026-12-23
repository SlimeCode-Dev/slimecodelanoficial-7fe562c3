import { Product, formatPrice, PLACEHOLDER_IMAGE } from "@/contexts/StoreContext";

export default function ProductCard({
  product,
  onView,
  isDemoImage = false,
}: {
  product: Product;
  onView: (product: Product) => void;
  isDemoImage?: boolean;
}) {
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-[26px] border border-[rgba(141,255,87,0.16)] bg-gradient-to-b from-[#101810] to-[#0b110b] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgba(57,255,20,0.55)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.45)]">
      <div className="relative aspect-square overflow-hidden bg-[#0a0f0a]">
        <img
          src={product.image || PLACEHOLDER_IMAGE}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = PLACEHOLDER_IMAGE;
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border border-[rgba(57,255,20,0.4)] bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#8dff57] backdrop-blur">
          {product.category}
        </span>
        {isDemoImage && (
          <span className="absolute bottom-3 left-3 rounded-full border border-[rgba(141,255,87,0.45)] bg-black/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#8dff57] backdrop-blur">
            Imagem de demonstração
          </span>
        )}
        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-[#39ff14] text-[#04150a] px-2.5 py-1 text-[10px] font-black shadow-[0_0_14px_rgba(57,255,20,0.5)]">
            -{discount}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg font-black text-white">
          {product.name}
        </h3>

        {/* Variant hints */}
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {product.sizes && product.sizes.length > 0 && (
            <span className="text-[11px] text-white/50">
              {product.sizes.join(" · ")}
            </span>
          )}
          {product.colors && product.colors.length > 0 && (
            <span className="flex items-center gap-1">
              {product.colors.slice(0, 4).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="h-3.5 w-3.5 rounded-full border border-white/30"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-end gap-2">
          <p className="text-2xl font-black text-[#39ff14]">
            {formatPrice(product.price)}
          </p>
          {discount > 0 && (
            <p className="mb-0.5 text-xs text-white/40 line-through">
              {formatPrice(product.oldPrice!)}
            </p>
          )}
        </div>

        <button
          onClick={() => onView(product)}
          className="mt-5 w-full rounded-2xl bg-gradient-to-br from-[#8dff57] via-[#39ff14] to-[#22d80d] px-4 py-3 text-sm font-black text-[#04150a] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(57,255,20,0.38)]"
        >
          Ver Detalhes
        </button>
      </div>
    </div>
  );
}
