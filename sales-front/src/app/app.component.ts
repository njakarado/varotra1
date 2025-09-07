import { Component, computed, inject, signal } from '@angular/core';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';
import { CommercialListComponent } from './components/commercial-list/commercial-list.component';
import { CommercialEditorComponent } from './components/commercial-editor/commercial-editor.component';
import { CommercialStore } from './store/commercial.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NzLayoutModule, NzGridModule, NzCollapseModule, CommercialListComponent, CommercialEditorComponent],
  template: `
  <nz-layout>
    <nz-content style="padding: 24px;">
      <nz-collapse [nzAccordion]="true">
        <nz-collapse-panel nzHeader="Liste des commerciaux" [nzActive]="!showEditor()" (nzActiveChange)="onListActiveChange($event)">
          <app-commercial-list (selectCommercial)="onSelect($event)" (deleteCommercial)="onDelete($event)"></app-commercial-list>
        </nz-collapse-panel>

        <nz-collapse-panel [nzHeader]="store.isCreateMode() ? 'Nouveau commercial' : 'Éditeur'"
                           [nzActive]="showEditor()" (nzActiveChange)="onEditorActiveChange($event)">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <h3 style="margin:0;">{{ store.isCreateMode() ? 'Nouveau commercial' : ('Détails : ' + store.selectedName()) }}</h3>
            <button nz-button (click)="backToList()">← Retour à la liste</button>
          </div>
          <app-commercial-editor [selectedId]="selectedId()"></app-commercial-editor>
        </nz-collapse-panel>
      </nz-collapse>
    </nz-content>
  </nz-layout>
  `
})
export class AppComponent {
  private _store = inject(CommercialStore);
  store = this._store;

  selectedId = signal<number | null>(null);
  showEditor = computed(() => this.store.isCreateMode() || this.store.hasSelection());

  onSelect(id: number) { this.selectedId.set(id); }
  onDelete(id: number) { if (this.selectedId() === id) this.selectedId.set(null); }

  backToList() {
    if (this.store.isCreateMode()) this.store.cancelCreate();
    this.selectedId.set(null);
    this.store.select(null);
  }
  onListActiveChange(active: boolean) {}
  onEditorActiveChange(active: boolean) { if (!active) this.backToList(); }
}
