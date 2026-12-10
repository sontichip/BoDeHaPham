import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getProductBySlug, getProductsByCategory, PRODUCTS } from "@/lib/mock-data";
import { CATEGORY_LABELS } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailInfo } from "@/components/ProductDetailInfo";
import { ProductImageGallery } from "@/components/ProductImageGallery";
import { getAssetUrl } from "@/lib/utils";

// Hỗ trợ Static Export cho GitHub Pages
export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export const revalidate = false;

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Không tìm thấy" };

  const ogImage = product.imageUrls[0] ? getAssetUrl(product.imageUrls[0]) : "";

  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630, alt: product.name }]
        : [],
    },
  };
}

export default function ProductPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      {/* Breadcrumb */}
      <nav className="py-4 md:py-6 flex items-center gap-1.5 text-xs text-stone-500 overflow-x-auto whitespace-nowrap scrollbar-none">
        <Link href="/" prefetch={false} className="hover:text-stone-900 transition-colors">
          Trang chủ
        </Link>
        <ChevronRight className="w-3 h-3 flex-shrink-0" />
        <Link
          href={`/?category=${product.category}#gallery`}
          prefetch={false}
          className="text-stone-700 hover:text-accent transition-colors"
        >
          {CATEGORY_LABELS[product.category] ?? product.category}
        </Link>
        <ChevronRight className="w-3 h-3 flex-shrink-0" />
        <span className="text-stone-900 truncate">{product.name}</span>
      </nav>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 pb-24">
        {/* Interactive Images Column with Lightbox */}
        <ProductImageGallery product={product} />

        {/* Live-synced Info Column */}
        <ProductDetailInfo initialProduct={product} />
      </div>

      {/* Tác phẩm liên quan */}
      {related.length > 0 && (
        <section className="py-20 border-t border-stone-200/80">
          <div className="mb-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
              Có thể bạn sẽ thích
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
