import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RTSeeMessenger } from '@rtsee/messenger';
import {
  JOIN_CHAT_TOKEN_URL_PARAM,
  RTSeeChatMemberRoles,
  RTSeeChatTypes,
} from '@rtsee/common';
import { RTSeeService } from '@rtsee-sample/core/services/rtsee.service';
import { AuthService } from '@rtsee-sample/modules/auth';

@Component({
  selector: 'app-messenger',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './messenger.component.html',
  styleUrl: './messenger.component.scss',
})
export default class MessengerComponent implements OnInit, OnDestroy {
  isDemoModalOpen = false;
  demoForm = {
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  };
  demoSubmitting = false;
  demoError: string | null = null;
  demoSuccessMessage: string | null = null;
  demoRequestId: string | null = null;
  testChatInProgress = false;

  constructor(
    public rtseeService: RTSeeService,
    private authService: AuthService
  ) {}

  get messenger(): RTSeeMessenger | undefined {
    return this.rtseeService.rtSee?.messenger;
  }

  ngOnInit(): void {
    this.rtseeService.rtSee.setActiveTab('messenger');
    this.rtseeService.rtSee.messenger?.collapseInfo();
  }

  ngOnDestroy(): void {
    this.rtseeService.rtSee.setActiveTab(null);
  }

  async onTestChatNow(): Promise<void> {
    if (!this.messenger || this.testChatInProgress) {
      return;
    }

    this.testChatInProgress = true;
    const newTab =
      typeof window !== 'undefined' ? window.open('about:blank', '_blank') : null;

    try {
      const openedChat = this.messenger.openedChat;
      let chatId: string | undefined;

      if (
        openedChat &&
        !openedChat.isPreset &&
        (openedChat.type === RTSeeChatTypes.GROUP ||
          openedChat.type === RTSeeChatTypes.CHANNEL)
      ) {
        const role = openedChat.getMyRole(this.messenger.clientId);
        if (
          role === RTSeeChatMemberRoles.ADMIN ||
          role === RTSeeChatMemberRoles.MODERATOR
        ) {
          chatId = openedChat.id;
        }
      }

      const result =
        await this.messenger.remoteActions.getChatInvitationLink.send({
          chatId,
        });

      const invitationLink = result?.invitationLink || '';
      let token = '';
      if (invitationLink) {
        try {
          const parsedInvite = new URL(
            invitationLink,
            typeof window !== 'undefined' ? window.location.origin : 'https://rtsee.io'
          );
          token = parsedInvite.searchParams.get(JOIN_CHAT_TOKEN_URL_PARAM) || '';
        } catch {
          const match = invitationLink.match(
            new RegExp(`[?&]${JOIN_CHAT_TOKEN_URL_PARAM}=([^&]+)`)
          );
          token = match?.[1] ? decodeURIComponent(match[1]) : '';
        }
      }

      const targetUrlObj = new URL(
        typeof window !== 'undefined' ? window.location.href : 'https://rtsee.io/messenger'
      );
      if (token) {
        targetUrlObj.searchParams.set(JOIN_CHAT_TOKEN_URL_PARAM, token);
      }
      targetUrlObj.searchParams.set('eraseAnonimousIdentity', 'true');
      const targetUrl = targetUrlObj.toString();

      this.rtseeService.rtSee?.eventsCollector?.send({
        name: 'test-chat-now-clicked',
        widget: 'test-chat-now-clicked',
        payload: {
          text: 'Test Chat Now',
          url: targetUrl,
          data: {
            source: 'messenger-page',
            chatId: chatId || undefined,
            chatName: openedChat?.name || undefined,
            inviteUrl: targetUrl,
          },
        },
      });

      if (newTab) {
        newTab.location.href = targetUrl;
      } else if (typeof window !== 'undefined') {
        window.open(targetUrl, '_blank');
      }
    } catch (e) {
      console.error('Failed to generate test chat invitation link', e);
      if (newTab) {
        newTab.close();
      }
    } finally {
      this.testChatInProgress = false;
    }
  }

  openDemoModal(prefillMessage?: string): void {
    this.isDemoModalOpen = true;
    this.demoError = null;
    this.demoSuccessMessage = null;
    if (prefillMessage) {
      this.demoForm.message = prefillMessage;
    }
    this.rtseeService.rtSee?.eventsCollector?.send({
      name: 'request-demo-clicked',
      widget: 'request-demo-clicked',
      payload: {
        text: prefillMessage || 'Request A Demo',
        url: typeof window !== 'undefined' ? window.location.href : undefined,
        data: {
          source: 'messenger-page',
          prefillMessage: prefillMessage || undefined,
        },
      },
    });
  }

  closeDemoModal(): void {
    this.isDemoModalOpen = false;
  }

  submitDemoRequest(): void {
    this.demoError = null;
    this.demoSuccessMessage = null;

    const email = this.demoForm.email.trim();
    const phone = this.demoForm.phone.trim();

    if (!email && !phone) {
      this.demoError =
        'Please enter either your email address or phone number so we can reach you.';
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.demoError = 'Please enter a valid email address.';
      return;
    }

    this.demoSubmitting = true;

    this.authService
      .requestDemo({
        email: email || undefined,
        phone: phone || undefined,
        name: this.demoForm.name.trim() || undefined,
        company: this.demoForm.company.trim() || undefined,
        message: this.demoForm.message.trim() || undefined,
      })
      .subscribe({
        next: (res) => {
          this.demoSubmitting = false;
          this.demoSuccessMessage =
            res?.message ||
            'Demo request received! Our team will reach out shortly.';
          this.demoRequestId = res?.requestId || null;
          this.demoForm.email = '';
          this.demoForm.phone = '';
          this.demoForm.message = '';
        },
        error: (err) => {
          this.demoSubmitting = false;
          this.demoError =
            err?.error?.message ||
            'Unable to submit request right now. Please try again shortly.';
        },
      });
  }

  scrollToSection(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
