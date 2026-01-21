export type Media = {
  id: number;
  attributes: {
    url: string;
    alternativeText?: string;
  };
};

export type ProductVariant = {
  id: number;
  attributes: {
    sku: string;
    size: "XS" | "S" | "M" | "L" | "XL";
    color: string;
    hexColor?: string;
    stock: number;
    price?: number;
    active: boolean;
    images?: {
      data: Media[];
    };
  };
};

export type Product = {
  id: number;
  attributes: {
    name: string;
    slug: string;
    description?: string;
    price: number;
    salePrice?: number;
    gender: "men" | "women" | "unisex";
    material?: string;
    fit?: "slim" | "regular" | "oversized";
    images: {
      data: Media[];
    };
    variants: {
      data: ProductVariant[];
    };
    category?: {
      data: {
        id: number;
        attributes: {
          name: string;
          slug: string;
        };
      };
    };
  };
};

export type StrapiResponse<T> = {
  data: T;
  meta: unknown;
};

// Define error response type from Strapi
export type StrapiErrorResponse = {
  error: {
    status: number;
    name: string;
    message: string;
    details?: {
      errors: Array<{
        id: string;
        message: string;
        field?: string;
      }>;
    };
  };
};
export type Category = {
  id: number;
  attributes: {
    name: string;
    slug: string;
    products: {
      data: Product[];
    };
  };
};