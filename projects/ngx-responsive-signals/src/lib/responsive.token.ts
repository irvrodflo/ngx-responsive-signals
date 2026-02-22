import { InjectionToken } from '@angular/core';

import { ResponsiveBreakpoints } from './responsive.models';

export const DEFAULT_BREAKPOINTS: ResponsiveBreakpoints = {
  mobile: 480,
  tablet: 768,
  largeTablet: 1024,
  desktop: 1280,
};

export const RESPONSIVE_BREAKPOINTS = new InjectionToken<ResponsiveBreakpoints>(
  'RESPONSIVE_BREAKPOINTS',
  {
    providedIn: 'root',
    factory: () => DEFAULT_BREAKPOINTS,
  },
);
