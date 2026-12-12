import { Component } from '@angular/core';
import { RTSeeAuthComponent } from '@rtsee/ngx';
import { AuthService } from '@rtsee-sample/modules/auth';


@Component({
  selector: 'rtsee-auth-page',
  standalone: true,
  imports: [
    RTSeeAuthComponent
  ],
  templateUrl: './auth.component.html',
})
export default class AuthComponent {
  constructor(public authService: AuthService) {
    console.log('AuthComponent');
  }
}
