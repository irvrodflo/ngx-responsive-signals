import { Pipe, PipeTransform } from '@angular/core';

import { Screen, SCREEN_ORDER, ResponsiveModifier, ResponsivePipeArg } from './responsive.models';

@Pipe({
  name: 'responsive',
})
export class ResponsivePipe implements PipeTransform {
  transform(currentScreen: Screen, arg: ResponsivePipeArg): boolean {
    const [screenKey, modifier] = arg.split(':') as [Screen, ResponsiveModifier | undefined];

    const current = SCREEN_ORDER[currentScreen];
    const target = SCREEN_ORDER[screenKey];

    if (current === undefined || target === undefined) {
      console.warn(`[responsive-signals] ResponsivePipe: unknown screen "${screenKey}"`);
      return false;
    }

    switch (modifier) {
      case 'least':
        return current >= target;
      case 'most':
        return current <= target;
      case 'larger':
        return current > target;
      case 'smaller':
        return current < target;
      default:
        return current === target;
    }
  }
}
