const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

if (!STRAPI_URL) {
  throw new Error("NEXT_PUBLIC_STRAPI_URL is not defined");
}

export function getStrapiURL(path: string) {
  return `${STRAPI_URL}${path}`;
}
export const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN || "";