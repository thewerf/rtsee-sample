import {IRTSeeSampleRoute} from "../../rtsee.app.routes";

export const PROFILE_ROUTES: IRTSeeSampleRoute[] = [
  {
    path: ':id',
    isEnabled: true,
    loadComponent: () => import('./components/profile/profile')
  }
];
