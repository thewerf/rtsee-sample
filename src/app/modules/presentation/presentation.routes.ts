import { IRTSeeSampleRoute } from "../../rtsee.app.routes";

export const PRESENTATION_ROUTES: IRTSeeSampleRoute[] = [
  {
    path: '',
    isEnabled: true,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'content'
      },
      {
        path: 'content',
        loadComponent: () => import('./components/content/content')
      },
      {
        path: 'content:id',
        loadComponent: () => import('./components/story/story')
      },
      {
        path: 'manage-content',
        loadComponent: () => import('./components/manage/manage')
      },
      {
        path: 'manage-content:1',
        loadComponent: () => import('./components/manage-item/manage-item')
      }
    ]
  }
];
