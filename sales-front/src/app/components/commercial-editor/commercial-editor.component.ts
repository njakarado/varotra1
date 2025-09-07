import { Component, Input, OnChanges, SimpleChanges, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { CommercialDetailTabComponent } from '../tabs/commercial-detail-tab.component';
import { CommercialAddressTabComponent } from '../tabs/commercial-address-tab.component';
import { CommercialOpportunitiesTabComponent } from '../tabs/commercial-opportunities-tab.component';
import { CommercialStore } from '../../store/commercial.store';

@Component({
  selector: 'app-commercial-editor',
  standalone: true,
  imports: [CommonModule, NzTabsModule, NzEmptyModule, CommercialDetailTabComponent, CommercialAddressTabComponent, CommercialOpportunitiesTabComponent],
  template: `
  <div *ngIf="store.isCreateMode() || store.hasSelection(); else empty">
    <nz-tabset [nzSelectedIndex]="selectedTab()" (nzSelectedIndexChange)="selectedTab.set($event)">
      <nz-tab nzTitle="Détail"><app-commercial-detail-tab></app-commercial-detail-tab></nz-tab>
      <nz-tab nzTitle="Adresse"><app-commercial-address-tab></app-commercial-address-tab></nz-tab>
      <nz-tab nzTitle="Opportunités"><app-commercial-opportunities-tab></app-commercial-opportunities-tab></nz-tab>
    </nz-tabset>
  </div>
  <ng-template #empty>
    <nz-empty [nzNotFoundContent]="'Sélectionnez un commercial ou créez-en un nouveau.'"></nz-empty>
  </ng-template>
  `
})
export class CommercialEditorComponent implements OnChanges {
  @Input({ required: false }) selectedId: number | null = null;
  selectedTab = signal(0);
  constructor(public store: CommercialStore) {}
  async ngOnChanges(changes: SimpleChanges) {
    if ('selectedId' in changes) {
      await this.store.select(this.selectedId ?? null);
      
      this.selectedTab.set(0);
    }
  }
}
