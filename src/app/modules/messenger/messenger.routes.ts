import { IRTSeeSampleRoute } from "../../rtsee.app.routes";

export const MESSENGER_ROUTES: IRTSeeSampleRoute[] = [
  {
    path: '',
    isEnabled: true,
    loadComponent: () => import('./components/messenger/messenger.component')
  }
];
