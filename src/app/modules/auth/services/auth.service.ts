import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IRTSeeAuthUser, RTSeeAuth, RTSeeAuthUser } from "@rtsee/auth";
import { IRTSeeUserData } from "../interfaces";
import { authConfig } from "../../../rtsee.app.routes";
import { environment } from "@rtsee-sample/env/environment";

export interface IRequestDemoPayload {
  email?: string;
  phone?: string;
  name?: string;
  company?: string;
  message?: string;
  rtseeAppId?: string;
}

export interface IRequestDemoResponse {
  success: boolean;
  requestId?: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  user: RTSeeAuthUser<IRTSeeUserData> | null = null;
  token: string | null = null;

  rtseeAuth: RTSeeAuth<IRTSeeUserData> = new RTSeeAuth<IRTSeeUserData>({
    authConfiguration: authConfig,
    onSignedIn: this.onSignedIn,
    onSignedOut: this.onSignedOut,
  });

  constructor(private http: HttpClient) {}

  onSignedIn(user: IRTSeeAuthUser<IRTSeeUserData>, token: string) {
    this.user = new RTSeeAuthUser(user);
    this.token = token;
  }

  onSignedOut() {
    console.log("We're out!");
  }

  logOut() {
    this.user = null;
    this.token = null;

    this.rtseeAuth.logOut()
  }

  requestDemo(payload: IRequestDemoPayload): Observable<IRequestDemoResponse> {
    return this.http.post<IRequestDemoResponse>(
      `${environment.apiUrl}/auth/request-demo`,
      {
        ...payload,
        rtseeAppId: payload.rtseeAppId || environment.rtseeAppId
      }
    );
  }
}
