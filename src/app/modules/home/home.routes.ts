import { IRTSeeSampleRoute } from "../../rtsee.app.routes";

export const HOME_ROUTES: IRTSeeSampleRoute[] = [
  {
    path: '',
    isEnabled: true,
    loadComponent: () => import('./components/home/home.component')
  },
  {
    path: 'story/:storyId',
    isEnabled: true,
    loadComponent: () => import('./components/story-details/story-details.component')
  }
];
