import { Injectable } from '@angular/core';
import { IMessengerComponentConfig } from "@rtsee/messenger";
import { RTSee } from "@rtsee/factory";
import { environment } from "@rtsee-sample/env/environment";
import { MessengerClientEvents } from "@rtsee/common";
import { Router } from "@angular/router";
import { AuthService } from "@rtsee-sample/modules/auth";
import {
  DEFAULT_RTSEE_APP_ID_PLACEHOLDER,
  RTSEE_CREATE_PROJECT_TUTORIAL_URL,
} from "@rtsee-sample/core/constants";

@Injectable({
  providedIn: 'root'
})
export class RTSeeService {
  rtSee: RTSee;
  readonly isUsingPlaceholderAppId: boolean;

  messengerConfig: IMessengerComponentConfig = {
    stickyCorners: true,
    position: 'fixed'
  };

  constructor(
    private router: Router,
    private authService: AuthService,
  ) {
    if (typeof window !== 'undefined' && window.location?.search) {
      try {
        const params = new URLSearchParams(window.location.search);
        if (
          params.get('eraseAnonimousIdentity') === 'true' ||
          params.get('eraseAnonymousIdentity') === 'true'
        ) {
          this.authService.logOut();
        }
      } catch {
        // Ignore URLSearchParams errors
      }
    }

    this.isUsingPlaceholderAppId =
      !environment.rtseeAppId ||
      environment.rtseeAppId.trim() === DEFAULT_RTSEE_APP_ID_PLACEHOLDER;

    if (this.isUsingPlaceholderAppId) {
      console.warn(
        `[RTSee Sample] rtseeAppId is set to the default placeholder ("${DEFAULT_RTSEE_APP_ID_PLACEHOLDER}"). ` +
        `Create an application at https://rtsee.io/applications and paste its ID into src/environments/environment.ts. ` +
        `Tutorial: ${RTSEE_CREATE_PROJECT_TUTORIAL_URL}`
      );
    }

    this.rtSee = new RTSee({
      wsUrl: environment.wsUrl,
      rtseeAppId: environment.rtseeAppId,
      conference: true,
      conferenceOptions: {
        ougoingMode: true,
      },
      token: this.authService.rtseeAuth.token || undefined,
      clientId: this.authService.rtseeAuth.user?.clientId || undefined,
      messenger: true,
      eventsCollector: true,
      eventsDashboard: true,
      presentation: true,
      utilities: true,
      presentationOptions: {
        roomPrefix: '/room'
      },
      companionUrl: environment.apiUrl
    });

    this.rtSee.messenger?.on(MessengerClientEvents.CHAT_OPENED, () => {
      if (
        this.rtSee.messenger?.inviteJoinInProgress ||
        this.rtSee.messenger?.pendingInviteToken ||
        (this.rtSee.messenger as any)?.suppressMessengerNavigation
      ) {
        return;
      }
      const cleanUrl = this.router.url.split('?')[0].split('#')[0];
      if (cleanUrl === '/' || cleanUrl === '') {
        return;
      }
      this.router.navigateByUrl('/messenger').then();
    });

    void this.initPayments();
  }

  async initPayments(): Promise<void> {
    if (!this.rtSee.messenger?.signalingClient.connection.myPeerPromise) {
      return;
    }

    this.rtSee.messenger?.signalingClient.connection.myPeerPromise.then(() => {
      if (!this.rtSee.messenger?.myPeer?.rtseeAppId || !environment.stripePublicKey) {
        return;
      }

      this.rtSee.messenger?.initPayments({
        baseApiUrl: environment.apiUrl,
        appId: this.rtSee.messenger.myPeer.rtseeAppId!,
        publicKey: environment.stripePublicKey,
        gTagEventName: environment.gTagId,
        isProdMode: environment.production
      });
    });
  }
}
