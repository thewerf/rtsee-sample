import { IRTSeeSampleRoute } from "../../rtsee.app.routes";

export const DASHBOARD_ROUTES: IRTSeeSampleRoute[] = [
  {
    path: '',
    isEnabled: true,
    loadComponent: () => import('./components/dashboard/dashboard.component')
  }
];
