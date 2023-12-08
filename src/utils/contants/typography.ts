import { TextVariant } from "@type/general"

type EnumTypographyType = Record<TextVariant, string>

const EnumTypography: EnumTypographyType = {
  "heading-xxl": "font-bold leading-9 text-xxl",
  "heading-xl": "font-bold leading-8 text-xl",
  "heading-lg": "font-bold leading-7 text-lg",
  "heading-md": "font-bold leading-6 text-md",
  "heading-sm": "font-bold leading-5 text-sm",
  "heading-xs": "font-bold leading-18px text-xs",
  "heading-xxs": "font-bold leading-4 text-xxs",
  "paragraph-lg": "font-normal leading-6 text-md",
  "paragraph-md": "font-normal leading-5 text-sm",
  "paragraph-sm": "font-normal leading-18px text-xs",
  "paragraph-xs": "font-normal leading-4 text-xxs",
  "paragraph-xxs": "font-normal leading-3 text-xxxs",
  "button-lg": "font-bold leading-6 text-md",
  "button-md": "font-bold leading-5 text-sm",
  "button-sm": "font-bold leading-18px text-xs",
  "button-xs": "font-normal leading-4 text-xxs",
  "caption-sm": "font-normal leading-18px text-xs",
  "caption-xs": "font-normal leading-4 text-xxs",
  "label-lg": "font-bold leading-7 text-lg",
  "label-md": "font-bold leading-6 text-md",
  "label-sm": "font-bold leading-5 text-sm",
  "label-xs": "font-bold leading-18px text-xs",
  "label-xxs": "font-bold leading-4 text-xxs",
  "special-lg": "font-normal italic leading-6 text-lg",
  "special-md": "font-normal italic leading-5 text-md",
  "special-sm": "font-normal italic leading-18px text-sm",
  "special-xs": "font-normal italic leading-4 text-xs",
  "special-xxs": "font-normal italic leading-3 text-xxs",
}

export default EnumTypography
