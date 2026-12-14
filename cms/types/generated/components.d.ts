import type { Schema, Struct } from '@strapi/strapi';

export interface BlogAuthor extends Struct.ComponentSchema {
  collectionName: 'components_blog_author';
  info: {
    description: 'The byline.';
    displayName: 'Author';
  };
  attributes: {
    initials: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 4;
        minLength: 1;
      }>;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    role: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
  };
}

export interface BlogCell extends Struct.ComponentSchema {
  collectionName: 'components_blog_cell';
  info: {
    description: 'One table cell.';
    displayName: 'Table cell';
  };
  attributes: {
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 340;
        minLength: 1;
      }>;
  };
}

export interface BlogChip extends Struct.ComponentSchema {
  collectionName: 'components_blog_chip';
  info: {
    description: 'A decorative product chip on the blog close. Tone names an existing colour.';
    displayName: 'Chip';
  };
  attributes: {
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
    tone: Schema.Attribute.Enumeration<['warning', 'success', 'blue']> &
      Schema.Attribute.Required;
  };
}

export interface BlogChrome extends Struct.ComponentSchema {
  collectionName: 'components_blog_chrome';
  info: {
    description: 'Labels around a single post. The article body is the post entry.';
    displayName: 'Post chrome';
  };
  attributes: {
    copied: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 16;
        minLength: 1;
      }>;
    copy: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    crumbBlog: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 16;
        minLength: 1;
      }>;
    crumbHome: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 16;
        minLength: 1;
      }>;
    ctaFallback: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
        minLength: 1;
      }>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    ctaLine: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 110;
        minLength: 1;
      }>;
    ctaPlaceholder: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    ctaSubmit: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    ctaSuccess: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
    ctaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
    facebook: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    faq: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    linkedin: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    minutes: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 10;
        minLength: 1;
      }>;
    note: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 16;
        minLength: 1;
      }>;
    pending: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
        minLength: 1;
      }>;
    published: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    readTime: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    relatedLine: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    relatedNext: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    relatedPrevious: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 24;
        minLength: 1;
      }>;
    relatedTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    shareLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 16;
        minLength: 1;
      }>;
    slide: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    tableHint: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
    toc: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    updated: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    writtenBy: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    x: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
  };
}

export interface BlogClose extends Struct.ComponentSchema {
  collectionName: 'components_blog_close';
  info: {
    description: 'The closing band on the blog hub.';
    displayName: 'Blog close';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
    chips: Schema.Attribute.Component<'blog.chip', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 3;
        },
        number
      >;
    ctaHref: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    line: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 110;
        minLength: 1;
      }>;
    scoreLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 24;
        minLength: 1;
      }>;
    scoreName: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    scoreValue: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 8;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
  };
}

export interface BlogCover extends Struct.ComponentSchema {
  collectionName: 'components_blog_cover';
  info: {
    description: 'The generated cover used when a post has no feature image.';
    displayName: 'Cover';
  };
  attributes: {
    icon: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 32;
        minLength: 1;
      }>;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    value: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 32;
        minLength: 1;
      }>;
  };
}

export interface BlogFaq extends Struct.ComponentSchema {
  collectionName: 'components_blog_faq';
  info: {
    description: 'The article FAQ block.';
    displayName: 'FAQ';
  };
  attributes: {
    items: Schema.Attribute.Component<'blog.faq-item', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
  };
}

export interface BlogFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_blog_faq_item';
  info: {
    description: 'One question and answer. Also feeds FAQPage structured data.';
    displayName: 'FAQ item';
  };
  attributes: {
    answer: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 1000;
        minLength: 1;
      }>;
    question: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
        minLength: 1;
      }>;
  };
}

export interface BlogHeading extends Struct.ComponentSchema {
  collectionName: 'components_blog_heading';
  info: {
    description: 'A section heading. Level 2 is listed in the table of contents.';
    displayName: 'Heading';
  };
  attributes: {
    level: Schema.Attribute.Enumeration<['2', '3', '4']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'2'>;
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
        minLength: 1;
      }>;
  };
}

export interface BlogHero extends Struct.ComponentSchema {
  collectionName: 'components_blog_hero';
  info: {
    description: 'Blog hub hero copy.';
    displayName: 'Blog hero';
  };
  attributes: {
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    formFallback: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
        minLength: 1;
      }>;
    formLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    formPlaceholder: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    formSubmit: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    formSuccess: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    line: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 210;
        minLength: 1;
      }>;
    note: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
    privacyHref: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    privacyLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
        minLength: 1;
      }>;
  };
}

export interface BlogImage extends Struct.ComponentSchema {
  collectionName: 'components_blog_image';
  info: {
    description: 'A body photo or an infographic. Files stay in /public.';
    displayName: 'Image';
  };
  attributes: {
    alt: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 350;
        minLength: 1;
      }>;
    caption: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    height: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    kind: Schema.Attribute.Enumeration<['body', 'info']> &
      Schema.Attribute.Required;
    src: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 180;
        minLength: 1;
      }>;
    width: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
  };
}

export interface BlogIndex extends Struct.ComponentSchema {
  collectionName: 'components_blog_index';
  info: {
    description: 'Labels for the article list. Page size stays in code.';
    displayName: 'Blog index';
  };
  attributes: {
    allLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    categoriesLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    emptyLine: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
        minLength: 1;
      }>;
    emptyReset: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    emptyTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
    featured: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    latest: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    line: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    next: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 16;
        minLength: 1;
      }>;
    pageWord: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 16;
        minLength: 1;
      }>;
    paginationLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    previous: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    readMore: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    search: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    subscribeCta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    subscribeLine: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
    subscribeTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
  };
}

export interface BlogLine extends Struct.ComponentSchema {
  collectionName: 'components_blog_line';
  info: {
    description: 'One list line. lead is the bold label before the colon.';
    displayName: 'Rich line';
  };
  attributes: {
    lead: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 1000;
        minLength: 1;
      }>;
  };
}

export interface BlogList extends Struct.ComponentSchema {
  collectionName: 'components_blog_list';
  info: {
    description: 'A bullet or numbered list.';
    displayName: 'List';
  };
  attributes: {
    items: Schema.Attribute.Component<'blog.line', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 15;
          min: 1;
        },
        number
      >;
    ordered: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface BlogNote extends Struct.ComponentSchema {
  collectionName: 'components_blog_note';
  info: {
    description: 'The article note box.';
    displayName: 'Note';
  };
  attributes: {
    children: Schema.Attribute.DynamicZone<
      ['blog.note-paragraph', 'blog.note-list']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
    label: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
  };
}

export interface BlogNoteList extends Struct.ComponentSchema {
  collectionName: 'components_blog_note_list';
  info: {
    description: 'A list inside a note box.';
    displayName: 'Note list';
  };
  attributes: {
    items: Schema.Attribute.Component<'blog.line', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 15;
          min: 1;
        },
        number
      >;
    ordered: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface BlogNoteParagraph extends Struct.ComponentSchema {
  collectionName: 'components_blog_note_paragraph';
  info: {
    description: 'A paragraph inside a note box.';
    displayName: 'Note paragraph';
  };
  attributes: {
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 1000;
        minLength: 1;
      }>;
  };
}

export interface BlogParagraph extends Struct.ComponentSchema {
  collectionName: 'components_blog_paragraph';
  info: {
    description: 'A body paragraph. lead marks the opening paragraph.';
    displayName: 'Paragraph';
  };
  attributes: {
    lead: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 1000;
        minLength: 1;
      }>;
  };
}

export interface BlogPhoto extends Struct.ComponentSchema {
  collectionName: 'components_blog_photo';
  info: {
    description: 'The post header, card and social image. 1920\u00D71080 WebP under /public.';
    displayName: 'Feature image';
  };
  attributes: {
    alt: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 350;
        minLength: 1;
      }>;
    height: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    src: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 180;
        minLength: 1;
      }>;
    thumbs: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    width: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
  };
}

export interface BlogQuote extends Struct.ComponentSchema {
  collectionName: 'components_blog_quote';
  info: {
    description: 'A pull quote.';
    displayName: 'Quote';
  };
  attributes: {
    cite: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 1000;
        minLength: 1;
      }>;
  };
}

export interface BlogStep extends Struct.ComponentSchema {
  collectionName: 'components_blog_step';
  info: {
    description: 'One step in an article step graphic.';
    displayName: 'Step';
  };
  attributes: {
    icon: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 32;
        minLength: 1;
      }>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface BlogSteps extends Struct.ComponentSchema {
  collectionName: 'components_blog_steps';
  info: {
    description: 'A step graphic.';
    displayName: 'Steps';
  };
  attributes: {
    caption: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    items: Schema.Attribute.Component<'blog.step', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
        minLength: 1;
      }>;
  };
}

export interface BlogTable extends Struct.ComponentSchema {
  collectionName: 'components_blog_table';
  info: {
    description: 'A data table. It scrolls sideways on phones.';
    displayName: 'Table';
  };
  attributes: {
    caption: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    head: Schema.Attribute.Component<'blog.cell', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 7;
          min: 1;
        },
        number
      >;
    rows: Schema.Attribute.Component<'blog.table-row', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 19;
          min: 1;
        },
        number
      >;
  };
}

export interface BlogTableRow extends Struct.ComponentSchema {
  collectionName: 'components_blog_table_row';
  info: {
    description: 'One body row. The first cell is the row header.';
    displayName: 'Table row';
  };
  attributes: {
    cells: Schema.Attribute.Component<'blog.cell', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 7;
          min: 1;
        },
        number
      >;
  };
}

export interface BlogTag extends Struct.ComponentSchema {
  collectionName: 'components_blog_tag';
  info: {
    description: 'One tag.';
    displayName: 'Tag';
  };
  attributes: {
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
  };
}

export interface CompanyDetails extends Struct.ComponentSchema {
  collectionName: 'components_company_details';
  info: {
    description: 'The shared email, phone, address and website.';
    displayName: 'Contact details';
  };
  attributes: {
    address: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 1;
      }>;
    email: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    phone: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    phoneHref: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    website: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface CompanyForm extends Struct.ComponentSchema {
  collectionName: 'components_company_form';
  info: {
    description: 'Labels and status lines for the contact form.';
    displayName: 'Contact form';
  };
  attributes: {
    company: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    email: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    errorEmail: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    errorMessage: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    errorName: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    fallback: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
        minLength: 1;
      }>;
    message: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    requestDemo: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
        minLength: 1;
      }>;
    sendError: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    sending: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    submit: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    success: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
  };
}

export interface CompanyItem extends Struct.ComponentSchema {
  collectionName: 'components_company_item';
  info: {
    description: 'A titled point on the about page.';
    displayName: 'Item';
  };
  attributes: {
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 190;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
  };
}

export interface CompanyLabels extends Struct.ComponentSchema {
  collectionName: 'components_company_labels';
  info: {
    description: 'Field labels on the contact page.';
    displayName: 'Contact labels';
  };
  attributes: {
    address: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    email: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    phone: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
    website: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 1;
      }>;
  };
}

export interface CompanySection extends Struct.ComponentSchema {
  collectionName: 'components_company_section';
  info: {
    description: 'A titled group of paragraphs.';
    displayName: 'Section';
  };
  attributes: {
    paragraphs: Schema.Attribute.Component<'company.text', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
  };
}

export interface CompanyText extends Struct.ComponentSchema {
  collectionName: 'components_company_text';
  info: {
    description: 'One paragraph.';
    displayName: 'Paragraph';
  };
  attributes: {
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 320;
        minLength: 1;
      }>;
  };
}

export interface FeatureClose extends Struct.ComponentSchema {
  collectionName: 'components_feature_close';
  info: {
    description: 'Feature page closing band.';
    displayName: 'Close';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta', false> &
      Schema.Attribute.Required;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface FeatureFaq extends Struct.ComponentSchema {
  collectionName: 'components_feature_faq';
  info: {
    description: 'Feature page FAQ.';
    displayName: 'FAQ';
  };
  attributes: {
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    items: Schema.Attribute.Component<'feature.faq-item', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 11;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface FeatureFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_feature_faq_item';
  info: {
    description: 'One feature-page question.';
    displayName: 'FAQ item';
  };
  attributes: {
    answer: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 620;
        minLength: 1;
      }>;
    question: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 140;
        minLength: 1;
      }>;
  };
}

export interface FeatureFlow extends Struct.ComponentSchema {
  collectionName: 'components_feature_flow';
  info: {
    description: 'An optional flow section.';
    displayName: 'Flow';
  };
  attributes: {
    anchor: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
        minLength: 1;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 414;
      }>;
    items: Schema.Attribute.Component<'feature.flow-item', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface FeatureFlowItem extends Struct.ComponentSchema {
  collectionName: 'components_feature_flow_item';
  info: {
    description: 'One item in a feature flow.';
    displayName: 'Flow item';
  };
  attributes: {
    icon: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 32;
        minLength: 1;
      }>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface FeatureGroup extends Struct.ComponentSchema {
  collectionName: 'components_feature_group';
  info: {
    description: 'A group of rows. anchor is the in-page id.';
    displayName: 'Feature group';
  };
  attributes: {
    anchor: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
        minLength: 1;
      }>;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 401;
      }>;
    rows: Schema.Attribute.Component<'feature.row', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
  };
}

export interface FeatureHero extends Struct.ComponentSchema {
  collectionName: 'components_feature_hero';
  info: {
    description: 'Feature page hero.';
    displayName: 'Feature hero';
  };
  attributes: {
    ctas: Schema.Attribute.Component<'shared.cta', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 1;
        },
        number
      >;
    points: Schema.Attribute.Component<'feature.point', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
        },
        number
      >;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 560;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    visual: Schema.Attribute.Component<'shared.shot', false> &
      Schema.Attribute.Required;
  };
}

export interface FeatureHow extends Struct.ComponentSchema {
  collectionName: 'components_feature_how';
  info: {
    description: 'Optional how-it-works section.';
    displayName: 'How';
  };
  attributes: {
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    steps: Schema.Attribute.Component<'feature.step', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface FeaturePoint extends Struct.ComponentSchema {
  collectionName: 'components_feature_point';
  info: {
    description: 'One bullet on a feature row.';
    displayName: 'Point';
  };
  attributes: {
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 90;
        minLength: 1;
      }>;
  };
}

export interface FeatureReason extends Struct.ComponentSchema {
  collectionName: 'components_feature_reason';
  info: {
    description: 'One reason card. icon is an Icon.astro name.';
    displayName: 'Reason';
  };
  attributes: {
    icon: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 32;
        minLength: 1;
      }>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface FeatureRow extends Struct.ComponentSchema {
  collectionName: 'components_feature_row';
  info: {
    description: 'One text-and-screenshot row.';
    displayName: 'Feature row';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    ctas: Schema.Attribute.Component<'shared.cta', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
        },
        number
      >;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    points: Schema.Attribute.Component<'feature.point', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
        },
        number
      >;
    pointsTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    side: Schema.Attribute.Enumeration<['left', 'right']>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 560;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
        minLength: 1;
      }>;
    visual: Schema.Attribute.Component<'shared.shot', false> &
      Schema.Attribute.Required;
  };
}

export interface FeatureStep extends Struct.ComponentSchema {
  collectionName: 'components_feature_step';
  info: {
    description: 'One how-it-works step.';
    displayName: 'How step';
  };
  attributes: {
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface FeatureWhy extends Struct.ComponentSchema {
  collectionName: 'components_feature_why';
  info: {
    description: 'Why Novara.';
    displayName: 'Why';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta', false> &
      Schema.Attribute.Required;
    reasons: Schema.Attribute.Component<'feature.reason', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface HomeAudience extends Struct.ComponentSchema {
  collectionName: 'components_home_audiences';
  info: {
    description: 'Who it is for heading, button label and its four fixed groups.';
    displayName: 'Audience';
  };
  attributes: {
    cta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 19;
        minLength: 1;
      }>;
    groups: Schema.Attribute.Component<'home.audience-group', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 4;
        },
        number
      >;
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 277;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
        minLength: 1;
      }>;
  };
}

export interface HomeAudienceGroup extends Struct.ComponentSchema {
  collectionName: 'components_home_audience_groups';
  info: {
    description: 'One Who it is for tab. Points must describe Available features only.';
    displayName: 'Audience group';
  };
  attributes: {
    built: Schema.Attribute.Component<'home.audience-point', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
          min: 3;
        },
        number
      >;
    description: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 220;
        minLength: 1;
      }>;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    points: Schema.Attribute.Component<'home.audience-point', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 9;
          min: 3;
        },
        number
      >;
    tagline: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 63;
      }>;
  };
}

export interface HomeAudiencePoint extends Struct.ComponentSchema {
  collectionName: 'components_home_audience_points';
  info: {
    description: 'One short line: a sub-audience or a check-marked point.';
    displayName: 'Audience point';
  };
  attributes: {
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 137;
        minLength: 1;
      }>;
  };
}

export interface HomeClose extends Struct.ComponentSchema {
  collectionName: 'components_home_closes';
  info: {
    description: 'Closing band heading, line and form button label.';
    displayName: 'Close band';
  };
  attributes: {
    cta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 19;
        minLength: 1;
      }>;
    line: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
        minLength: 1;
      }>;
  };
}

export interface HomeDecide extends Struct.ComponentSchema {
  collectionName: 'components_home_decides';
  info: {
    description: 'Decide heading and sub. The board, evidence and status strings stay in code.';
    displayName: 'Decide';
  };
  attributes: {
    sub: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 145;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
        minLength: 1;
      }>;
  };
}

export interface HomeFaq extends Struct.ComponentSchema {
  collectionName: 'components_home_faqs';
  info: {
    description: 'FAQ heading and items (3 to 10).';
    displayName: 'FAQ';
  };
  attributes: {
    items: Schema.Attribute.Component<'home.faq-item', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 10;
          min: 3;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 45;
        minLength: 1;
      }>;
  };
}

export interface HomeFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_home_faq_items';
  info: {
    description: 'One FAQ question and answer. Also feeds the FAQPage JSON-LD.';
    displayName: 'FAQ item';
  };
  attributes: {
    answer: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 420;
        minLength: 1;
      }>;
    question: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
  };
}

export interface HomeFooter extends Struct.ComponentSchema {
  collectionName: 'components_home_footers';
  info: {
    description: 'Footer text and the maker link.';
    displayName: 'Footer';
  };
  attributes: {
    address: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    copyright: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 17;
        minLength: 1;
      }>;
    email: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    line: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 95;
        minLength: 1;
      }>;
    maker: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 28;
        minLength: 1;
      }>;
    makerHref: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
        minLength: 1;
      }>;
    phone: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
      }>;
  };
}

export interface HomeHero extends Struct.ComponentSchema {
  collectionName: 'components_home_heros';
  info: {
    description: 'Hero headline and sub.';
    displayName: 'Hero';
  };
  attributes: {
    sub: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 374;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 39;
        minLength: 1;
      }>;
  };
}

export interface HomeHow extends Struct.ComponentSchema {
  collectionName: 'components_home_hows';
  info: {
    description: 'How it works heading and its nine steps.';
    displayName: 'How';
  };
  attributes: {
    intro: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 210;
      }>;
    steps: Schema.Attribute.Component<'home.step', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 9;
          min: 9;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 62;
        minLength: 1;
      }>;
  };
}

export interface HomeNav extends Struct.ComponentSchema {
  collectionName: 'components_home_navs';
  info: {
    description: 'Header and footer link labels. The targets (#results etc.) stay in code.';
    displayName: 'Nav';
  };
  attributes: {
    cta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 19;
        minLength: 1;
      }>;
    faqLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 10;
        minLength: 1;
      }>;
    howLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 16;
        minLength: 1;
      }>;
    interviewLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 12;
        minLength: 1;
      }>;
    resultsLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 10;
        minLength: 1;
      }>;
    screeningLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 12;
        minLength: 1;
      }>;
  };
}

export interface HomePlatform extends Struct.ComponentSchema {
  collectionName: 'components_home_platforms';
  info: {
    description: 'Platform heading and its nine fixed tiles. Each tile is a named field so text cannot be paired with the wrong demo.';
    displayName: 'Platform';
  };
  attributes: {
    analytics: Schema.Attribute.Component<'home.tile', false> &
      Schema.Attribute.Required;
    candidate: Schema.Attribute.Component<'home.tile', false> &
      Schema.Attribute.Required;
    career: Schema.Attribute.Component<'home.tile', false> &
      Schema.Attribute.Required;
    dashboard: Schema.Attribute.Component<'home.tile', false> &
      Schema.Attribute.Required;
    interviews: Schema.Attribute.Component<'home.tile', false> &
      Schema.Attribute.Required;
    intro: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 371;
        minLength: 1;
      }>;
    jobs: Schema.Attribute.Component<'home.tile', false> &
      Schema.Attribute.Required;
    pipeline: Schema.Attribute.Component<'home.tile', false> &
      Schema.Attribute.Required;
    scheduling: Schema.Attribute.Component<'home.tile', false> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 71;
        minLength: 1;
      }>;
  };
}

export interface HomeResults extends Struct.ComponentSchema {
  collectionName: 'components_home_resultss';
  info: {
    description: 'Results heading and caption. The figures and funnel stay in code.';
    displayName: 'Results';
  };
  attributes: {
    caption: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 77;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 45;
        minLength: 1;
      }>;
  };
}

export interface HomeStep extends Struct.ComponentSchema {
  collectionName: 'components_home_steps';
  info: {
    description: 'One step of How it works.';
    displayName: 'How step';
  };
  attributes: {
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 184;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 45;
        minLength: 1;
      }>;
  };
}

export interface HomeTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_home_testimonials';
  info: {
    description: 'Heading of the candidate testimonials section after Results. The quotes, names, photos and order stay in code. Optional: the code default shows when unset.';
    displayName: 'Testimonials';
  };
  attributes: {
    readMore: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 24;
      }>;
    showLess: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 24;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
        minLength: 1;
      }>;
  };
}

export interface HomeTile extends Struct.ComponentSchema {
  collectionName: 'components_home_tiles';
  info: {
    description: 'Title and line of one platform tile.';
    displayName: 'Platform tile';
  };
  attributes: {
    line: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 136;
        minLength: 1;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 28;
        minLength: 1;
      }>;
  };
}

export interface LegalDocument extends Struct.ComponentSchema {
  collectionName: 'components_legal_document';
  info: {
    description: 'One policy. anchor is the in-page id.';
    displayName: 'Document';
  };
  attributes: {
    anchor: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    effective: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    sections: Schema.Attribute.Component<'legal.section', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 21;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    updated: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
  };
}

export interface LegalItem extends Struct.ComponentSchema {
  collectionName: 'components_legal_item';
  info: {
    description: 'One bullet in a legal list.';
    displayName: 'List item';
  };
  attributes: {
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 350;
        minLength: 1;
      }>;
  };
}

export interface LegalLines extends Struct.ComponentSchema {
  collectionName: 'components_legal_lines';
  info: {
    description: 'Labelled lines.';
    displayName: 'Lines';
  };
  attributes: {
    items: Schema.Attribute.Component<'legal.pair', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
          min: 1;
        },
        number
      >;
  };
}

export interface LegalList extends Struct.ComponentSchema {
  collectionName: 'components_legal_list';
  info: {
    description: 'A bullet list.';
    displayName: 'List';
  };
  attributes: {
    items: Schema.Attribute.Component<'legal.item', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 13;
          min: 1;
        },
        number
      >;
  };
}

export interface LegalPair extends Struct.ComponentSchema {
  collectionName: 'components_legal_pair';
  info: {
    description: 'A label and a value.';
    displayName: 'Labelled line';
  };
  attributes: {
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
        minLength: 1;
      }>;
  };
}

export interface LegalParagraph extends Struct.ComponentSchema {
  collectionName: 'components_legal_paragraph';
  info: {
    description: 'A legal paragraph. requires hides it until jurisdiction is set.';
    displayName: 'Paragraph';
  };
  attributes: {
    requires: Schema.Attribute.Enumeration<['jurisdiction']>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 350;
        minLength: 1;
      }>;
  };
}

export interface LegalSection extends Struct.ComponentSchema {
  collectionName: 'components_legal_section';
  info: {
    description: 'One numbered legal section.';
    displayName: 'Section';
  };
  attributes: {
    blocks: Schema.Attribute.DynamicZone<
      ['legal.paragraph', 'legal.list', 'legal.terms', 'legal.lines']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
          min: 1;
        },
        number
      >;
    heading: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
        minLength: 1;
      }>;
    headingWithout: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    requires: Schema.Attribute.Enumeration<['jurisdiction']>;
  };
}

export interface LegalTerm extends Struct.ComponentSchema {
  collectionName: 'components_legal_term';
  info: {
    description: 'A bold term and its meaning.';
    displayName: 'Defined term';
  };
  attributes: {
    term: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
        minLength: 1;
      }>;
    text: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 350;
        minLength: 1;
      }>;
  };
}

export interface LegalTerms extends Struct.ComponentSchema {
  collectionName: 'components_legal_terms';
  info: {
    description: 'Bold-term paragraphs.';
    displayName: 'Terms';
  };
  attributes: {
    items: Schema.Attribute.Component<'legal.term', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
  };
}

export interface SeoMeta extends Struct.ComponentSchema {
  collectionName: 'components_seo_metas';
  info: {
    description: 'Per-page SEO fields. focusKeyword and keywords feed the editor SEO panel only and are never rendered as meta tags.';
    displayName: 'SEO meta';
  };
  attributes: {
    breadcrumbLabel: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    canonicalUrl: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    focusKeyword: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    follow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    index: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    keywords: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 255;
      }>;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 170;
        minLength: 50;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    ogDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 90;
      }>;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_cta';
  info: {
    description: 'A designed button: label, link and an optional style that already exists in code.';
    displayName: 'CTA';
  };
  attributes: {
    href: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
        minLength: 1;
      }>;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
        minLength: 1;
      }>;
    variant: Schema.Attribute.Enumeration<['primary', 'secondary']>;
  };
}

export interface SharedLine extends Struct.ComponentSchema {
  collectionName: 'components_shared_line';
  info: {
    description: 'One short line of text.';
    displayName: 'Line';
  };
  attributes: {
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
        minLength: 1;
      }>;
  };
}

export interface SharedShot extends Struct.ComponentSchema {
  collectionName: 'components_shared_shot';
  info: {
    description: 'An image that already lives under /public. Width and height are the file\u2019s pixel size.';
    displayName: 'Screenshot';
  };
  attributes: {
    alt: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 1;
      }>;
    height: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    src: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 180;
        minLength: 1;
      }>;
    width: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'blog.author': BlogAuthor;
      'blog.cell': BlogCell;
      'blog.chip': BlogChip;
      'blog.chrome': BlogChrome;
      'blog.close': BlogClose;
      'blog.cover': BlogCover;
      'blog.faq': BlogFaq;
      'blog.faq-item': BlogFaqItem;
      'blog.heading': BlogHeading;
      'blog.hero': BlogHero;
      'blog.image': BlogImage;
      'blog.index': BlogIndex;
      'blog.line': BlogLine;
      'blog.list': BlogList;
      'blog.note': BlogNote;
      'blog.note-list': BlogNoteList;
      'blog.note-paragraph': BlogNoteParagraph;
      'blog.paragraph': BlogParagraph;
      'blog.photo': BlogPhoto;
      'blog.quote': BlogQuote;
      'blog.step': BlogStep;
      'blog.steps': BlogSteps;
      'blog.table': BlogTable;
      'blog.table-row': BlogTableRow;
      'blog.tag': BlogTag;
      'company.details': CompanyDetails;
      'company.form': CompanyForm;
      'company.item': CompanyItem;
      'company.labels': CompanyLabels;
      'company.section': CompanySection;
      'company.text': CompanyText;
      'feature.close': FeatureClose;
      'feature.faq': FeatureFaq;
      'feature.faq-item': FeatureFaqItem;
      'feature.flow': FeatureFlow;
      'feature.flow-item': FeatureFlowItem;
      'feature.group': FeatureGroup;
      'feature.hero': FeatureHero;
      'feature.how': FeatureHow;
      'feature.point': FeaturePoint;
      'feature.reason': FeatureReason;
      'feature.row': FeatureRow;
      'feature.step': FeatureStep;
      'feature.why': FeatureWhy;
      'home.audience': HomeAudience;
      'home.audience-group': HomeAudienceGroup;
      'home.audience-point': HomeAudiencePoint;
      'home.close': HomeClose;
      'home.decide': HomeDecide;
      'home.faq': HomeFaq;
      'home.faq-item': HomeFaqItem;
      'home.footer': HomeFooter;
      'home.hero': HomeHero;
      'home.how': HomeHow;
      'home.nav': HomeNav;
      'home.platform': HomePlatform;
      'home.results': HomeResults;
      'home.step': HomeStep;
      'home.testimonials': HomeTestimonials;
      'home.tile': HomeTile;
      'legal.document': LegalDocument;
      'legal.item': LegalItem;
      'legal.lines': LegalLines;
      'legal.list': LegalList;
      'legal.pair': LegalPair;
      'legal.paragraph': LegalParagraph;
      'legal.section': LegalSection;
      'legal.term': LegalTerm;
      'legal.terms': LegalTerms;
      'seo.meta': SeoMeta;
      'shared.cta': SharedCta;
      'shared.line': SharedLine;
      'shared.shot': SharedShot;
    }
  }
}
