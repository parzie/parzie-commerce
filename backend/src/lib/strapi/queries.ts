import { fetcher } from "@/src/lib/utils/fetcher";
import { getStrapiURL } from "./client";
import { Product, StrapiResponse } from "./types";

const populateProduct = [
  "images",
  "variants",
  "variants.images",
  "category",
].join(",");

export async function getProducts() {
  const url = getStrapiURL(`/api/products?populate=${populateProduct}`);

  return fetcher<StrapiResponse<Product[]>>(url, {
    next: { revalidate: 60 },
  });
}

export async function getProductBySlug(slug: string) {
  const url = getStrapiURL(
    `/api/products?filters[slug][$eq]=${slug}&populate=${populateProduct}`,
  );

  return fetcher<StrapiResponse<Product[]>>(url, {
    next: { revalidate: 60 },
  });
}

export async function getHomepage() {
  const url = getStrapiURL("/api/homepage?populate=*");

  return fetcher(url, {
    next: { revalidate: 300 },
  });
}

export async function getGlobalSettings() {
  const url = getStrapiURL("/api/global?populate=defaultSeo,logo");

  return fetcher(url, {
    next: { revalidate: 300 },
  });
}

// Fetch categories with their products
export async function getCategories() {
  const url = getStrapiURL("/api/categories?populate=products");

  return fetcher<
    StrapiResponse<
      Array<{ id: number; attributes: { name: string; slug: string } }>
    >
  >(url, {
    next: { revalidate: 300 },
  });
}
