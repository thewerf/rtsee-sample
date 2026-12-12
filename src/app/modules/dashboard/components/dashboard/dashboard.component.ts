import {Component, OnDestroy, OnInit} from '@angular/core';
import {RTSeeService} from "@rtsee-sample/core/services/rtsee.service";


@Component({
  selector: 'rtsee-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html'
})
export default class DashboardComponent implements OnInit, OnDestroy {
  constructor(private rtseeService: RTSeeService) {}

  ngOnInit() {
    this.rtseeService.rtSee.setActiveTab('events-dashboard');
  }

  ngOnDestroy() {
    this.rtseeService.rtSee.setActiveTab(null);
  }
}
