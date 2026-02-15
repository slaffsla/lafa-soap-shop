import Link from "next/link";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="group cursor-pointer">
        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
          {product.emoji}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-primary-600 font-semibold text-lg">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
