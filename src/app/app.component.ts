import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { INavigationConfig, RTSee } from '@rtsee/factory';
import { RTSeeContainerComponent } from '@rtsee/ngx';
import { RTSeeService } from "./core/services/rtsee.service";
import { appRouterConfig, IRTSeeSampleRoute } from "./rtsee.app.routes";
import { AuthService } from "@rtsee-sample/modules/auth";
import { RTSeeAuth } from "@rtsee/auth";
import { ConfirmPopup } from "primeng/confirmpopup";
import { Toast } from "primeng/toast";
import { ConfirmationService, MessageService } from "primeng/api";

@Component({
  selector: 'rtsee-sample-root',
  imports: [RouterOutlet, RTSeeContainerComponent, ConfirmPopup, Toast],
  templateUrl: './app.component.html',
  standalone: true,
})
export class App {
  private confirmationService: ConfirmationService = inject(ConfirmationService);
  private messageService: MessageService = inject(MessageService);

  rtSee: RTSee;
  navConfig: INavigationConfig<IRTSeeSampleRoute> = appRouterConfig;
  auth: RTSeeAuth;

  constructor(
    private rtseeService: RTSeeService,
    private authService: AuthService
  ) {
    this.rtSee = rtseeService.rtSee;
    this.auth = this.authService.rtseeAuth;
  }
}
