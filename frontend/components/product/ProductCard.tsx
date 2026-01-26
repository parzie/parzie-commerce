import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/strapi/types";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  const { name, slug, price, salePrice, images } = product.attributes;
  const image = images.data[0];

  return (
    <Link href={`/shop/${slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100">
        {image && (
          <Image
            src={image.attributes.url}
            alt={image.attributes.alternativeText ?? name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>

      <div className="mt-3 space-y-1">
        <h3 className="text-sm font-medium">{name}</h3>

        <div className="text-sm">
          {salePrice ? (
            <>
              <span className="text-red-600">${salePrice}</span>
              <span className="ml-2 line-through text-gray-400">${price}</span>
            </>
          ) : (
            <span>${price}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
