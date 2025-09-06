import type { Schema, Struct } from '@strapi/strapi';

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

export interface UiButton extends Struct.ComponentSchema {
  collectionName: 'components_ui_buttons';
  info: {
    displayName: 'Button';
    icon: 'cursor';
  };
  attributes: {
    endIcon: Schema.Attribute.Media<'images'>;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean;
    page: Schema.Attribute.Relation<'oneToOne', 'api::page.page'>;
    singles: Schema.Attribute.Enumeration<['home-page']> &
      Schema.Attribute.Required;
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

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sections.content': SectionsContent;
      'ui.button': UiButton;
    }
  }
}
