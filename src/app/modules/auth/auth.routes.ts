
import { authConfig, IRTSeeSampleRoute } from "../../rtsee.app.routes";
import { AuthEndpointsKeys } from "@rtsee/auth";

const blankRedirect: IRTSeeSampleRoute = {
  path: '',
  isEnabled: true,
  pathMatch: 'full',
  redirectTo: authConfig.getRoutePath(AuthEndpointsKeys.SIGN_IN)
};

export const AUTH_ROUTES: IRTSeeSampleRoute[] = [
  {
    path: '',
    isEnabled: true,
    children: [
      blankRedirect,
      ...authConfig.routes.map((r) => {
        return {
          isEnabled: true,
          title: r.pageName,
          path: r.pageRoute,
          link: r.pageRoute,
          name: r.friendlyTitle,
          loadComponent: () => import('./components/auth.component')
        }
      })
    ]
  }
];
