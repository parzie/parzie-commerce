import type { Schema, Struct } from '@strapi/strapi';

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'SEO';
    icon: 'code';
  };
  attributes: {
    metaDescription: Schema.Attribute.String;
    metaImage: Schema.Attribute.Media<'images'>;
    metaTitle: Schema.Attribute.String;
  };
}

export interface SharedSizeGuide extends Struct.ComponentSchema {
  collectionName: 'components_shared_size_guides';
  info: {
    displayName: 'Size Guide';
    icon: 'expand';
  };
  attributes: {
    chest: Schema.Attribute.String;
    length: Schema.Attribute.String;
    size: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.seo': SharedSeo;
      'shared.size-guide': SharedSizeGuide;
    }
  }
}
