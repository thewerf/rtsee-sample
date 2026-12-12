import { Injectable } from '@angular/core';
import {AuthService} from "@rtsee-sample/modules/auth/services";

@Injectable({
  providedIn: 'root'
})
export class GuardService {

  constructor(
    private readonly authService: AuthService,
  ) {
  }

  public isAuthorized(): boolean {
    return Boolean(this.authService.rtseeAuth
      && this.authService.rtseeAuth.token
      && this.authService.rtseeAuth.user);
  }
}
