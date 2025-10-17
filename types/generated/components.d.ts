import type { Schema, Struct } from '@strapi/strapi';

export interface GlobalContactInformation extends Struct.ComponentSchema {
  collectionName: 'components_global_contact_informations';
  info: {
    displayName: 'Contact Information';
    icon: 'envelop';
  };
  attributes: {
    address: Schema.Attribute.Text;
    email: Schema.Attribute.String;
    phone: Schema.Attribute.String;
  };
}

export interface GlobalFooter extends Struct.ComponentSchema {
  collectionName: 'components_global_footers';
  info: {
    displayName: 'Footer';
  };
  attributes: {
    contact: Schema.Attribute.Component<'global.contact-information', false>;
    copyright: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    legalLinks: Schema.Attribute.Component<'ui.link', false>;
    logo: Schema.Attribute.Media<'images'>;
    quickLinks: Schema.Attribute.Component<'ui.link', true>;
    siteName: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GlobalHeader extends Struct.ComponentSchema {
  collectionName: 'components_global_headers';
  info: {
    displayName: 'Header';
    icon: 'cog';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images'>;
    navigation: Schema.Attribute.Component<'ui.link', true>;
  };
}

export interface PartialsActionCard extends Struct.ComponentSchema {
  collectionName: 'components_partials_action_cards';
  info: {
    displayName: 'Action Card';
  };
  attributes: {
    action: Schema.Attribute.Component<'ui.button', false> &
      Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    subtitle: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PartialsFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_partials_feature_cards';
  info: {
    displayName: 'Feature Card';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PartialsIconCard extends Struct.ComponentSchema {
  collectionName: 'components_partials_icon_cards';
  info: {
    displayName: 'Icon Card';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsActionCardGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_action_card_grids';
  info: {
    displayName: 'Action Card Grid';
    icon: 'apps';
  };
  attributes: {
    cards: Schema.Attribute.Component<'partials.action-card', true>;
    subtitle: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsContact extends Struct.ComponentSchema {
  collectionName: 'components_sections_contacts';
  info: {
    displayName: 'Contact';
    icon: 'paperPlane';
  };
  attributes: {
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsContent extends Struct.ComponentSchema {
  collectionName: 'components_sections_contents';
  info: {
    displayName: 'Content';
    icon: 'write';
  };
  attributes: {
    content: Schema.Attribute.Blocks & Schema.Attribute.Required;
  };
}

export interface SectionsFeatureCardGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_feature_card_grids';
  info: {
    displayName: 'Feature Card Grid';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'partials.feature-card', true>;
    subtitle: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsHeading extends Struct.ComponentSchema {
  collectionName: 'components_sections_headings';
  info: {
    displayName: 'Heading';
    icon: 'italic';
  };
  attributes: {
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    displayName: 'Hero';
    icon: 'landscape';
  };
  attributes: {
    actions: Schema.Attribute.Component<'ui.button', true>;
    backgroundImage: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    withGradient: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsIconCardGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_icon_card_grids';
  info: {
    displayName: 'Icon Card Grid';
    icon: 'grid';
  };
  attributes: {
    cards: Schema.Attribute.Component<'partials.icon-card', true>;
    description: Schema.Attribute.Text;
    subtitle: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsInfoBlock extends Struct.ComponentSchema {
  collectionName: 'components_sections_info_blocks';
  info: {
    displayName: 'Info Block';
  };
  attributes: {
    actions: Schema.Attribute.Component<'ui.button', true>;
    content: Schema.Attribute.Blocks & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SeoOpenGraph extends Struct.ComponentSchema {
  collectionName: 'components_seo_open_graphs';
  info: {
    displayName: 'Open Graph';
  };
  attributes: {
    ogDescription: Schema.Attribute.Text;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String;
    ogType: Schema.Attribute.Enumeration<['website', 'article']> &
      Schema.Attribute.DefaultTo<'website'>;
    ogUrl: Schema.Attribute.String;
  };
}

export interface SeoSeo extends Struct.ComponentSchema {
  collectionName: 'components_seo_seos';
  info: {
    displayName: 'SEO';
    icon: 'globe';
  };
  attributes: {
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.Text;
    metaRobot: Schema.Attribute.Enumeration<
      ['index,follow', 'noindex,nofollow']
    > &
      Schema.Attribute.DefaultTo<'index,follow'>;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    og: Schema.Attribute.Component<'seo.open-graph', false>;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface UiButton extends Struct.ComponentSchema {
  collectionName: 'components_ui_buttons';
  info: {
    displayName: 'Button';
    icon: 'cursor';
  };
  attributes: {
    endIcon: Schema.Attribute.Media<'images'>;
    href: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean;
    page: Schema.Attribute.Relation<'oneToOne', 'api::page.page'>;
    singles: Schema.Attribute.Enumeration<['home']>;
    size: Schema.Attribute.Enumeration<['small', 'medium', 'large']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'medium'>;
    startIcon: Schema.Attribute.Media<'images'>;
    type: Schema.Attribute.Enumeration<['link', 'page', 'single']> &
      Schema.Attribute.Required;
    variant: Schema.Attribute.Enumeration<
      ['primary', 'secondary', 'outlined', 'link']
    > &
      Schema.Attribute.Required;
  };
}

export interface UiLink extends Struct.ComponentSchema {
  collectionName: 'components_ui_links';
  info: {
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    endIcon: Schema.Attribute.Media<'images'>;
    href: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean;
    page: Schema.Attribute.Relation<'oneToOne', 'api::page.page'>;
    singles: Schema.Attribute.Enumeration<['home']>;
    startIcon: Schema.Attribute.Media<'images'>;
    type: Schema.Attribute.Enumeration<['link', 'page', 'single']>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'global.contact-information': GlobalContactInformation;
      'global.footer': GlobalFooter;
      'global.header': GlobalHeader;
      'partials.action-card': PartialsActionCard;
      'partials.feature-card': PartialsFeatureCard;
      'partials.icon-card': PartialsIconCard;
      'sections.action-card-grid': SectionsActionCardGrid;
      'sections.contact': SectionsContact;
      'sections.content': SectionsContent;
      'sections.feature-card-grid': SectionsFeatureCardGrid;
      'sections.heading': SectionsHeading;
      'sections.hero': SectionsHero;
      'sections.icon-card-grid': SectionsIconCardGrid;
      'sections.info-block': SectionsInfoBlock;
      'seo.open-graph': SeoOpenGraph;
      'seo.seo': SeoSeo;
      'ui.button': UiButton;
      'ui.link': UiLink;
    }
  }
}
