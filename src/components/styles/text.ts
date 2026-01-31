import type { TextProps } from '@chakra-ui/react';

export enum TextVariant {
  //
}

export const TextStyles: Record<TextVariant, TextProps> = Object.freeze({
  //
});

const getFontSizeFromVariant = (variant?: TextVariant) => {
  return variant ? TextStyles[variant].fontSize : undefined;
};

const getFontWeightFromVariant = (variant?: TextVariant) => {
  return variant ? TextStyles[variant].fontWeight : undefined;
};

const getLineHeightFromVariant = (variant?: TextVariant) => {
  return variant ? TextStyles[variant].lineHeight : undefined;
};

const getLetterSpacingFromVariant = (variant?: TextVariant) => {
  return variant ? TextStyles[variant].letterSpacing : undefined;
};

export const buildTextStyles = ({
  base,
  sm,
  md,
}: {
  base?: TextVariant;
  sm?: TextVariant;
  md?: TextVariant;
}) => {
  return {
    fontSize: {
      base: getFontSizeFromVariant(base),
      sm: getFontSizeFromVariant(sm),
      md: getFontSizeFromVariant(md),
    },
    fontWeight: {
      base: getFontWeightFromVariant(base),
      sm: getFontWeightFromVariant(sm),
      md: getFontWeightFromVariant(md),
    },
    lineHeight: {
      base: getLineHeightFromVariant(base),
      sm: getLineHeightFromVariant(sm),
      md: getLineHeightFromVariant(md),
    },
    letterSpacing: {
      base: getLetterSpacingFromVariant(base),
      sm: getLetterSpacingFromVariant(sm),
      md: getLetterSpacingFromVariant(md),
    },
  };
};
