export enum Screen {
  Mobile = 'mobile',
  Tablet = 'tablet',
  LargeTablet = 'largeTablet',
  Desktop = 'desktop',
  LargeDesktop = 'largeDesktop',
}

export const SCREEN_ORDER: Record<Screen, number> = {
  [Screen.Mobile]: 0,
  [Screen.Tablet]: 1,
  [Screen.LargeTablet]: 2,
  [Screen.Desktop]: 3,
  [Screen.LargeDesktop]: 4,
};

export interface ResponsiveBreakpoints {
  mobile: number;
  tablet: number;
  largeTablet: number;
  desktop: number;
}

export type ResponsiveModifier = 'least' | 'most' | 'larger' | 'smaller';

type ScreenWithModifier = `${Screen}:${ResponsiveModifier}`;
export type ResponsivePipeArg = `${Screen}` | ScreenWithModifier;
