import { TextVariant } from "@type/general";

type EnumTypographyType = Record<TextVariant, string>;

const EnumTypography: EnumTypographyType = {
  "heading-xxl": "font-bold leading-9 text-xxl",
  "heading-xl": "font-bold leading-8 text-xl",
  "heading-lg": "font-bold leading-7 text-lg",
  "heading-md": "font-bold leading-6 text-md",
  "heading-sm": "font-bold leading-5 text-sm",
  "heading-xs": "font-bold leading-18px text-xs",
  "heading-xxs": "font-bold leading-4 text-xxs",
  "paragraph-lg": "font-normal leading-6 text-lg",
  "paragraph-md": "font-normal leading-5 text-md",
  "paragraph-sm": "font-normal leading-18px text-sm",
  "paragraph-xs": "font-normal leading-4 text-xs",
  "paragraph-xxs": "font-normal leading-3 text-xxs",
  "button-lg": "font-bold leading-6 text-lg",
  "button-md": "font-bold leading-5 text-md",
  "button-sm": "font-bold leading-18px text-sm",
  "button-xs": "font-normal leading-4 text-xs",
  "caption-sm": "font-normal leading-18px text-sm",
  "caption-xs": "font-normal leading-4 text-xs",
  "label-lg": "font-bold leading-4 text-xxs",
  "label-md": "font-bold leading-4 text-xxs",
  "label-sm": "font-bold leading-4 text-xxs",
  "label-xs": "font-bold leading-4 text-xxs",
  "label-xxs": "font-bold leading-4 text-xxs",
  "special-lg": "font-bold leading-4 text-xxs",
  "special-md": "font-bold leading-4 text-xxs",
  "special-sm": "font-bold leading-4 text-xxs",
  "special-xs": "font-bold leading-4 text-xxs",
  "special-xxs": "font-bold leading-4 text-xxs",
};

export default EnumTypography;
