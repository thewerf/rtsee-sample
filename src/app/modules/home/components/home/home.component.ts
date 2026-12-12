import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, Subject, Subscription } from 'rxjs';
import { RTSee } from '@rtsee/factory';
import { IPeer } from '@rtsee/core';
import { RTSeeService } from '@rtsee-sample/core/services/rtsee.service';
import { environment } from '@rtsee-sample/env/environment';
import {
  DEFAULT_RTSEE_APP_ID_PLACEHOLDER,
  RTSEE_APPLICATIONS_URL,
  RTSEE_CREATE_PROJECT_TUTORIAL_URL,
  RTSEE_DOCS_URL,
  RTSEE_SAMPLE_REPO_URL,
} from '@rtsee-sample/core/constants';

type SocketStatus = 'connecting' | 'connected' | 'disconnected' | 'error';

@Component({
  selector: 'rtsee-sample-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export default class HomeComponent implements OnInit, OnDestroy {
  readonly rtSee: RTSee;
  readonly wsUrl: string = environment.wsUrl;
  readonly apiUrl: string = environment.apiUrl;
  readonly rtseeAppId: string = environment.rtseeAppId;
  readonly placeholderAppId: string = DEFAULT_RTSEE_APP_ID_PLACEHOLDER;
  readonly tutorialUrl: string = RTSEE_CREATE_PROJECT_TUTORIAL_URL;
  readonly docsUrl: string = RTSEE_DOCS_URL;
  readonly applicationsUrl: string = RTSEE_APPLICATIONS_URL;
  readonly repoUrl: string = RTSEE_SAMPLE_REPO_URL;

  readonly isPlaceholderAppId: boolean;

  socketStatus: SocketStatus = 'connecting';
  socketError: string | null = null;
  connectedPeer: IPeer | null = null;
  lastEventMessage: string | null = null;

  textInput: FormControl<string | null> = new FormControl<string>('');

  private readonly query: Subject<string> = new Subject();
  private querySub?: Subscription;

  private readonly onSocketConnect = (): void => {
    this.socketStatus = 'connected';
    this.socketError = null;
  };

  private readonly onSocketDisconnect = (): void => {
    this.socketStatus = 'disconnected';
  };

  private readonly onSocketConnectError = (err: Error): void => {
    this.socketStatus = 'error';
    this.socketError = err?.message || 'Unable to connect to rtsee-service.';
  };

  readonly envSnippet: string = `// src/environments/environment.ts
export const environment = {
  production: false,
  rtseeAppId: 'YOUR_RTSEE_APP_ID_FROM_RTSEE_IO',
  wsUrl: 'https://api.rtsee.io',
  apiUrl: 'https://api.rtsee.io',
};`;

  readonly socketInitSnippet: string = `// src/app/core/services/rtsee.service.ts
this.rtSee = new RTSee({
  wsUrl: environment.wsUrl,
  rtseeAppId: environment.rtseeAppId,
  messenger: true,
  conference: true,
  eventsCollector: true,
  eventsDashboard: true,
  utilities: true,
});`;

  constructor(public rtseeService: RTSeeService) {
    this.rtSee = rtseeService.rtSee;
    this.isPlaceholderAppId = rtseeService.isUsingPlaceholderAppId;

    this.querySub = this.query.pipe(debounceTime(500)).subscribe((value) => {
      this.sendInputChangedEvent(value);
    });
  }

  ngOnInit(): void {
    this.rtSee.setActiveTab(null);
    this.bindSocketConnectionState();
  }

  ngOnDestroy(): void {
    this.querySub?.unsubscribe();
    const socket = this.rtSee.socketConnection?.socket;
    if (socket) {
      socket.off('connect', this.onSocketConnect);
      socket.off('disconnect', this.onSocketDisconnect);
      socket.off('connect_error', this.onSocketConnectError);
    }
  }

  private bindSocketConnectionState(): void {
    const connection = this.rtSee.socketConnection;
    if (!connection) {
      this.socketStatus = 'disconnected';
      return;
    }

    if (connection.myPeer) {
      this.connectedPeer = connection.myPeer;
    }

    if (connection.socket?.connected) {
      this.socketStatus = 'connected';
    }

    if (connection.socket) {
      connection.socket.on('connect', this.onSocketConnect);
      connection.socket.on('disconnect', this.onSocketDisconnect);
      connection.socket.on('connect_error', this.onSocketConnectError);
    }

    connection.myPeerPromise?.then((peer: IPeer) => {
      this.connectedPeer = peer;
      if (connection.socket?.connected) {
        this.socketStatus = 'connected';
      }
    });
  }

  onButtonClicked(color: string): void {
    if (!this.rtSee.eventsCollector) {
      return;
    }
    this.rtSee.eventsCollector.send({
      name: 'button_clicked',
      payload: {
        data: { color },
      },
    });
    this.lastEventMessage = `Sent event "button_clicked" with color="${color}"`;
  }

  onKeyUp(): void {
    this.query.next(this.textInput.value || '');
  }

  sendInputChangedEvent(value: string): void {
    if (!this.rtSee.eventsCollector) {
      return;
    }
    this.rtSee.eventsCollector.send({
      name: 'input-changed',
      payload: {
        data: { text: value },
      },
    });
    this.lastEventMessage = `Sent event "input-changed" with text="${value}"`;
  }
}
