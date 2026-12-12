import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RTSee } from "@rtsee/factory";
import { Subscription } from "rxjs";
import { RTSeeService } from "@rtsee-sample/core/services/rtsee.service";
import { IPeer } from "@rtsee/core";

@Component({
  selector: 'rtsee-sample-story-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './story-details.component.html'
})
export default class StoryDetailsComponent implements OnInit, OnDestroy {
  rtSee: RTSee;
  private routeSub: Subscription | undefined;

  constructor(
    public rtseeService: RTSeeService,
    private route: ActivatedRoute
  ) {
    this.rtSee = rtseeService.rtSee;
  }

  ngOnInit(): void {
    const peer: IPeer | null = this.rtSee.presentation?.myPeer || null;

    if (peer) {
      const topicKey: string = peer.language || 'eng';
      this.initPresentation(topicKey);
    } else {
      this.rtSee.presentation?.signalingClient.connection.myPeerPromise?.then((rPeer: IPeer) => {
        const topicKey: string = rPeer.language || 'eng';
        this.initPresentation(topicKey);
      });
    }

    this.rtSee.setActiveTab('presentation');

    this.rtSee.on('languageChanged', (key: string) => {
      if (this.rtSee.presentation) {
        this.rtSee.presentation.topicKey = key;
        void this.rtSee.presentation.loadCategories();
      }
    });
  }

  initPresentation(topicKey: string): void {
    this.routeSub = this.route.paramMap.subscribe((params: ParamMap) => {
      const storyId: string | null = params.get('storyId');
      if (storyId) {
        void this.rtSee.presentation?.openStoryDetails(storyId);
        this.rtSee.presentation?.init(undefined, topicKey);
      } else {
        throw new Error(`No story with id ${storyId}`);
      }
    });
  }

  ngOnDestroy(): void {
    this.rtSee.setActiveTab(null);

    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }
}
