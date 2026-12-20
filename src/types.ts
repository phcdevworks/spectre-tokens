import type { SpectreGeneratedTokens } from './generated/tokens';

export type ColorScale = Record<string, string>;

export type TokenScale = Record<string, string>;

export interface TypographyScaleEntry {
  fontSize: string;
  lineHeight: string;
  fontWeight?: number;
  letterSpacing?: string;
}

export interface FontScaleEntry {
  size: string;
  lineHeight: string;
  weight: number;
}

export interface TypographyRoleEntry {
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
  letterSpacing: string;
}

export type TypographyHeadingEntry = TypographyRoleEntry;

export type TypographyBodyEntry = TypographyRoleEntry;

export interface TypographyTokens {
  families: Record<string, string>;
  scale: Record<string, TypographyScaleEntry>;
  heading: Record<string, TypographyHeadingEntry>;
  body: TypographyBodyEntry;
  display: Record<string, TypographyRoleEntry>;
  lead: TypographyRoleEntry;
  // per-breakpoint overrides of heading/display role fields, applied inside
  // an @media (min-width) block
  responsive: Record<
    string,
    {
      heading?: Record<string, Partial<TypographyRoleEntry>>;
      display?: Record<string, Partial<TypographyRoleEntry>>;
    }
  >;
}

export interface TransitionTokens {
  duration: TokenScale;
  easing: TokenScale;
}

export interface AnimationEntry {
  duration: string;
  easing: string;
  keyframes: string;
}

export interface AccessibilityTokens {
  focusRing: {
    width: string;
    offset: string;
    style: string;
  };
  minTouchTarget: string;
  minTextSize: string;
}

export interface ButtonStateTokens {
  bg: string;
  bgHover: string;
  bgActive: string;
  bgDisabled: string;
  text: string;
  textDisabled: string;
  border?: string;
  borderDisabled?: string;
  shadow?: string;
  focusRing?: string;
  focusVisible?: string;
}

export interface FormStateTokens {
  bg?: string;
  border: string;
  text?: string;
  placeholder?: string;
  ring?: string;
}

export interface ComponentAccentTokens<Value = string> {
  neutral: Value;
  brand: Value;
  info: Value;
  success: Value;
  warning: Value;
  danger: Value;
  cta: Value;
  accent: Value;
  thickness: Value;
}

export interface ComponentBadgeTokens<Value = string> {
  neutralBg: Value;
  neutralBgHover?: Value;
  neutralText: Value;
  infoBg: Value;
  infoBgHover?: Value;
  infoText: Value;
  successBg: Value;
  successBgHover?: Value;
  successText: Value;
  warningBg: Value;
  warningBgHover?: Value;
  warningText: Value;
  dangerBg: Value;
  dangerBgHover?: Value;
  dangerText: Value;
  accent: ComponentAccentTokens<Value>;
}

export interface ComponentIconBoxTokens<Value = string> {
  bg: Value;
  border: Value;
  iconDefault: Value;
  iconSuccess: Value;
  iconWarning: Value;
  iconDanger: Value;
  bgBrand: Value;
  iconBrand: Value;
}

export interface ComponentTestimonialTokens<Value = string> {
  bg: Value;
  bgHover?: Value;
  border: Value;
  text: Value;
  authorName: Value;
  authorTitle: Value;
  quoteMark: Value;
  accent: ComponentAccentTokens<Value>;
}

export interface ComponentQuoteTokens<Value = string> {
  text: Value;
  attributionName: Value;
  attributionRole: Value;
  mark: Value;
  border: Value;
  accent: ComponentAccentTokens<Value>;
}

export interface ComponentPricingCardTokens<Value = string> {
  bg: Value;
  bgHover?: Value;
  border: Value;
  featuredBg: Value;
  featuredText: Value;
  featuredBadgeBg: Value;
  featuredBadgeText: Value;
  price: Value;
  priceDescription: Value;
  accent: ComponentAccentTokens<Value>;
}

export interface ComponentRatingTokens<Value = string> {
  starFilled: Value;
  starEmpty: Value;
  text: Value;
}

export interface ComponentNavTokens<Value = string> {
  bg: Value;
  text: Value;
  link: Value;
  linkHover: Value;
  linkActive: Value;
  border: Value;
  accent: ComponentAccentTokens<Value>;
}

export interface ComponentFooterTokens<Value = string> {
  bg: Value;
  text: Value;
  heading: Value;
  muted: Value;
  link: Value;
  linkHover: Value;
  border: Value;
  divider: Value;
  chipBg: Value;
  accent: ComponentAccentTokens<Value>;
  light: ComponentFooterLightTokens<Value>;
}

export interface ComponentFooterLightTokens<Value = string> {
  bg: Value;
  text: Value;
  heading: Value;
  muted: Value;
  link: Value;
  linkHover: Value;
  border: Value;
  divider: Value;
  chipBg: Value;
  accent: Omit<ComponentAccentTokens<Value>, 'thickness'>;
}

export interface ComponentModalTokens<Value = string> {
  bg: Value;
  shadow: Value;
  border: Value;
  overlay: Value;
  accent: ComponentAccentTokens<Value>;
}

export interface ComponentToastVariantTokens<Value = string> {
  bg: Value;
  text: Value;
  border: Value;
  icon: Value;
}

export interface ComponentToastTokens<Value = string> {
  success: ComponentToastVariantTokens<Value>;
  warning: ComponentToastVariantTokens<Value>;
  danger: ComponentToastVariantTokens<Value>;
  info: ComponentToastVariantTokens<Value>;
  accent: ComponentAccentTokens<Value>;
}

export interface ComponentTooltipTokens<Value = string> {
  bg: Value;
  text: Value;
  border: Value;
  accent: ComponentAccentTokens<Value>;
}

export interface ComponentDropdownTokens<Value = string> {
  bg: Value;
  border: Value;
  item: {
    default: Value;
    hover: Value;
    active: Value;
    text: Value;
  };
  accent: ComponentAccentTokens<Value>;
}

export interface ComponentSelectionControlTokens<Value = string> {
  bg: Value;
  border: Value;
  checkedBg: Value;
  checkedBorder: Value;
  text: Value;
  disabledBg: Value;
  disabledBorder: Value;
}

export interface ComponentSelectTokens<Value = string> {
  bg: Value;
  border: Value;
  text: Value;
  placeholderText: Value;
  disabledBg: Value;
  disabledBorder: Value;
  focusBorder: Value;
  borderInvalid: Value;
  bgInvalid: Value;
  borderSuccess: Value;
  bgSuccess: Value;
}

export interface ComponentTextareaTokens<Value = string> {
  bg: Value;
  border: Value;
  text: Value;
  placeholder: Value;
  disabledBg: Value;
  disabledBorder: Value;
  focusBorder: Value;
  borderInvalid: Value;
  bgInvalid: Value;
  borderSuccess: Value;
  bgSuccess: Value;
}

export interface ComponentFieldsetTokens<Value = string> {
  border: Value;
  legendText: Value;
}

export interface ComponentLabelTokens<Value = string> {
  text: Value;
  disabledText: Value;
  requiredIndicatorText: Value;
}

export interface ComponentTokens<Value = string> {
  card: {
    text: Value;
    textMuted: Value;
    padding: TokenScale;
    accent: ComponentAccentTokens<Value>;
  };
  input: {
    text: Value;
    placeholder: Value;
  };
  button: {
    textDefault: Value;
    textOnPrimary: Value;
  };
  badge: ComponentBadgeTokens<Value>;
  iconBox: ComponentIconBoxTokens<Value>;
  testimonial: ComponentTestimonialTokens<Value>;
  quote: ComponentQuoteTokens<Value>;
  pricingCard: ComponentPricingCardTokens<Value>;
  rating: ComponentRatingTokens<Value>;
  nav: ComponentNavTokens<Value>;
  footer: ComponentFooterTokens<Value>;
  modal: ComponentModalTokens<Value>;
  toast: ComponentToastTokens<Value>;
  tooltip: ComponentTooltipTokens<Value>;
  dropdown: ComponentDropdownTokens<Value>;
  checkbox: ComponentSelectionControlTokens<Value>;
  radio: ComponentSelectionControlTokens<Value>;
  select: ComponentSelectTokens<Value>;
  textarea: ComponentTextareaTokens<Value>;
  fieldset: ComponentFieldsetTokens<Value>;
  label: ComponentLabelTokens<Value>;
  [key: string]: unknown;
}

export type SpectreModeName = 'default' | 'dark' | 'highContrast';

export type SemanticTokenValue = string;

export interface SpectreModeTokens {
  surface: {
    page: SemanticTokenValue;
    card: SemanticTokenValue;
    input: SemanticTokenValue;
    overlay: SemanticTokenValue;
    subtle: SemanticTokenValue;
    hero: SemanticTokenValue;
    hover: SemanticTokenValue;
    selected: SemanticTokenValue;
    active: SemanticTokenValue;
    divider: SemanticTokenValue;
  };
  text: {
    onPage: {
      default: SemanticTokenValue;
      muted: SemanticTokenValue;
      subtle: SemanticTokenValue;
      meta: SemanticTokenValue;
      brand: SemanticTokenValue;
    };
    onSurface: {
      default: SemanticTokenValue;
      muted: SemanticTokenValue;
      subtle: SemanticTokenValue;
      meta: SemanticTokenValue;
      brand: SemanticTokenValue;
    };
  };
  forms: {
    default: {
      bg: SemanticTokenValue;
      text: SemanticTokenValue;
      placeholder: SemanticTokenValue;
      // dark and high-contrast only; the default mode uses forms.default.border
      border?: SemanticTokenValue;
    };
    // dark and high-contrast only; the default mode uses the top-level forms.*
    hover?: Record<string, SemanticTokenValue>;
    focus?: Record<string, SemanticTokenValue>;
    focusVisible?: Record<string, SemanticTokenValue>;
    // dark and high-contrast only; the default mode uses the top-level forms.*
    valid?: Record<string, SemanticTokenValue>;
    invalid?: Record<string, SemanticTokenValue>;
    disabled?: Record<string, SemanticTokenValue>;
  };
  component: ComponentTokens<SemanticTokenValue>;
  // dark and high-contrast only; the default mode uses the top-level action.*
  action?: Record<string, SemanticTokenValue>;
  // dark and high-contrast only; the default mode uses the top-level
  // decorative.gradient.*
  decorative?: { gradient: Record<string, SemanticTokenValue> };
  // high-contrast mode only; other modes use the top-level buttons.* and link.*
  buttons?: Record<string, Record<string, SemanticTokenValue>>;
  link?: Record<string, SemanticTokenValue>;
}

export type SpectreTokens = SpectreGeneratedTokens;

export interface LayoutTokens {
  section: {
    padding: TokenScale;
    gap: TokenScale;
  };
  stack: {
    gap: TokenScale;
  };
  container: {
    paddingInline: TokenScale;
    maxWidth: string;
    maxWidthProse: string;
    maxWidthWide: string;
  };
  hero: {
    paddingTop: TokenScale;
    paddingBottom: TokenScale;
  };
  sidebar: {
    width: string;
  };
  prose: {
    flow: TokenScale;
  };
  responsive: Record<
    string,
    {
      section: {
        padding: TokenScale;
        gap: TokenScale;
      };
      stack: {
        gap: TokenScale;
      };
      container: {
        paddingInline: TokenScale;
      };
    }
  >;
}

export interface ControlSizeTokens {
  height: string;
  paddingInline: string;
  iconSize: string;
}

export interface ControlTokens {
  sm: ControlSizeTokens;
  md: ControlSizeTokens;
  lg: ControlSizeTokens;
  compact: {
    sm: ControlSizeTokens;
    md: ControlSizeTokens;
    lg: ControlSizeTokens;
  };
}

export interface ElevationLevelTokens {
  shadow: string;
  surface: string;
  zIndex: string;
}

export interface ElevationTokens {
  flat: ElevationLevelTokens;
  raised: ElevationLevelTokens;
  overlay: ElevationLevelTokens;
  modal: ElevationLevelTokens;
}

export type Tokens = SpectreGeneratedTokens;

export type CssVariableMap = Record<string, string>;

export interface CssVariableOptions {
  selector?: string;
  prefix?: string;
}
