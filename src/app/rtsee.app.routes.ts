import { APP_NAME, ROOT_ROUTES_NAMES, SITE_LOGO } from "@rtsee-sample/core/constants";
import { RTSeeAuthConfiguration } from "@rtsee/auth";
import { INavigationConfig, IRouteConfig, RTSeeRoutesList } from "@rtsee/factory";
import { Route } from "@angular/router";
import { environment } from "@rtsee-sample/env/environment";

export interface IRTSeeSampleRoute extends Route, IRouteConfig { }

export const authConfig: RTSeeAuthConfiguration = new RTSeeAuthConfiguration({
  baseUrl: environment.apiUrl,
  rtseeAppId: environment.rtseeAppId,
  appLogo: SITE_LOGO
});

export const ROUTES: IRTSeeSampleRoute[] = [
  {
    path: '',
    isEnabled: true,
    name: 'home',
    link: '',
    iconClassName: 'icon-home',
    exactActiveLinkMatcher: true,
    loadChildren: () => import('./modules/home/home.routes').then(r => r.HOME_ROUTES)
  },
  {
    path: ROOT_ROUTES_NAMES.messenger,
    isEnabled: true,
    name: ROOT_ROUTES_NAMES.messenger,
    link: ROOT_ROUTES_NAMES.messenger,
    pathMatch: 'full',
    iconClassName: 'icon-chat',
    rtseeRoute: RTSeeRoutesList.MESSENGER,
    loadChildren: () => import('./modules/messenger/messenger.routes').then(r => r.MESSENGER_ROUTES)
  },
  {
    path: ROOT_ROUTES_NAMES.auth,
    isEnabled: true,
    link: authConfig.routesPrefix,
    loadChildren: () => import('./modules/auth/auth.routes').then(r => r.AUTH_ROUTES)
  },
  {
    path: ROOT_ROUTES_NAMES.dashboard,
    isEnabled: true,
    name: ROOT_ROUTES_NAMES.dashboard,
    link: ROOT_ROUTES_NAMES.dashboard,
    pathMatch: 'full',
    iconClassName: 'icon-space-dashboard',
    rtseeRoute: RTSeeRoutesList.EVENTS_DASHBOARD,
    fullContent: true,
    loadChildren: () => import('./modules/dashboard/dashboard.routes').then(r => r.DASHBOARD_ROUTES)
  },
  {
    path: ROOT_ROUTES_NAMES.profile,
    isEnabled: true,
    name: ROOT_ROUTES_NAMES.profile,
    link: ROOT_ROUTES_NAMES.profile,
    rtseeRoute: RTSeeRoutesList.PROFILE,
    fullContent: true,
    loadChildren: () => import('./modules/profile/profile.routes').then(r => r.PROFILE_ROUTES)
  }
];

export const appRouterConfig: INavigationConfig<IRTSeeSampleRoute> = {
  siteName: APP_NAME,
  siteLogo: {
    src: SITE_LOGO,
    classNames: [],
    alt: SITE_LOGO
  },
  homeUrl: '',
  routes: ROUTES
};
