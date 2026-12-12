import {Component, OnDestroy, OnInit} from '@angular/core';
import {RTSeeService} from "@rtsee-sample/core/services/rtsee.service";
import {ActivatedRoute, ParamMap, Router} from "@angular/router";
import {RTSeeMessengerEvents} from "@rtsee/common";
import {ROOT_ROUTES_NAMES} from "@rtsee-sample/core/constants";

@Component({
  selector: 'rtsee-sample-profile',
  imports: [],
  templateUrl: './profile.html'
})
export default class Profile implements OnInit, OnDestroy {
  onOwnProfileClosedCallback: () => void;

  constructor(
    private rtseeService: RTSeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.onOwnProfileClosedCallback = this.goToMessengerPage.bind(this);
  }

  ngOnInit() {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const userId: string | null = params.get('id'); // 'id' matches the parameter name in the route config
      this.rtseeService.rtSee.setActiveTab('messenger');
      this.rtseeService.rtSee.messenger?.closeChat();
      this.rtseeService.rtSee.messenger?.on(RTSeeMessengerEvents.OWN_PROFILE_CLOSED, this.onOwnProfileClosedCallback);

      this.rtseeService.rtSee.messenger?.signalingClient?.connection?.myPeerPromise?.then(() => {
        this.rtseeService.rtSee.messenger?.openProfile(this.rtseeService.rtSee.messenger.myPeer.clientId);
      })
    });

    this.route.queryParamMap.subscribe((params: ParamMap) => {
      const paymentSessionId: string | null = params.get('payment_session_id'); // 'id' matches the parameter name in the route config
      if (paymentSessionId) {
        console.log(`Payment session id ${paymentSessionId}`);
        this.rtseeService.rtSee.messenger?.openPaymentValidationPage(paymentSessionId);
      }
    });
  }

  ngOnDestroy() {
    this.rtseeService.rtSee.setActiveTab(null);
    this.rtseeService.rtSee.messenger?.off(RTSeeMessengerEvents.OWN_PROFILE_CLOSED, this.onOwnProfileClosedCallback);
  }

  goToMessengerPage() {
    void this.router.navigate([`/${ROOT_ROUTES_NAMES.messenger}`]);
  }
}
