import {
  computed,
  inject,
  Injectable,
  PLATFORM_ID,
  signal,
  DestroyRef,
  Signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { Screen, SCREEN_ORDER } from './responsive.models';
import { RESPONSIVE_BREAKPOINTS } from './responsive.token';

const DEFAULT_SSR_WIDTH = 0;
const DEBOUNCE_MS = 150;

@Injectable({ providedIn: 'root' })
export class ResponsiveService {
  private readonly bp = inject(RESPONSIVE_BREAKPOINTS);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly _width = signal<number>(this.isBrowser ? window.innerWidth : DEFAULT_SSR_WIDTH);

  public readonly screen = computed<Screen>(() => {
    const w = this._width();
    if (w <= this.bp.mobile) return Screen.Mobile;
    if (w <= this.bp.tablet) return Screen.Tablet;
    if (w <= this.bp.largeTablet) return Screen.LargeTablet;
    if (w <= this.bp.desktop) return Screen.Desktop;
    return Screen.LargeDesktop;
  });

  constructor() {
    if (!this.isBrowser) return;

    let debounceTimer: ReturnType<typeof setTimeout>;

    const onResize = (): void => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => this._width.set(window.innerWidth), DEBOUNCE_MS);
    };

    window.addEventListener('resize', onResize, { passive: true });

    this.destroyRef.onDestroy(() => {
      clearTimeout(debounceTimer);
      window.removeEventListener('resize', onResize);
    });
  }

  public is(screen: Screen): Signal<boolean> {
    return computed(() => this.screen() === screen);
  }

  public isLarger(screen: Screen): Signal<boolean> {
    return computed(() => SCREEN_ORDER[this.screen()] > SCREEN_ORDER[screen]);
  }

  public isAtLeast(screen: Screen): Signal<boolean> {
    return computed(() => SCREEN_ORDER[this.screen()] >= SCREEN_ORDER[screen]);
  }

  public isSmaller(screen: Screen): Signal<boolean> {
    return computed(() => SCREEN_ORDER[this.screen()] < SCREEN_ORDER[screen]);
  }

  public isAtMost(screen: Screen): Signal<boolean> {
    return computed(() => SCREEN_ORDER[this.screen()] <= SCREEN_ORDER[screen]);
  }
}
