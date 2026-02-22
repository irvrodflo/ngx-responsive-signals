import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';

import { ResponsiveBreakpoints } from './responsive.models';
import { DEFAULT_BREAKPOINTS, RESPONSIVE_BREAKPOINTS } from './responsive.token';

export function provideResponsive(
  breakpoints?: Partial<ResponsiveBreakpoints>,
): EnvironmentProviders {
  const merged = { ...DEFAULT_BREAKPOINTS, ...breakpoints };

  return makeEnvironmentProviders([
    {
      provide: RESPONSIVE_BREAKPOINTS,
      useValue: merged,
    },
  ]);
}
