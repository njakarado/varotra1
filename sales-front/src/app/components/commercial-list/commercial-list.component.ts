import { Component, EventEmitter, OnInit, Output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { CommercialStore } from '../../store/commercial.store';
import { FormsModule } from '@angular/forms';
import { NzInputModule } from 'ng-zorro-antd/input';

@Component({
  selector: 'app-commercial-list',
  standalone: true,
  imports: [CommonModule, NzTableModule, NzButtonModule, NzIconModule, NzPopconfirmModule, FormsModule, NzInputModule],
  template: `
  <div>
    <h2 style="margin-bottom:8px;">Commerciaux</h2>

    <div style="display:flex; gap:8px; align-items:center; margin-bottom:8px;">
      <input nz-input placeholder="Filtrer (nom/prénom)" [(ngModel)]="filter" />
      <button nz-button nzType="primary" (click)="newCommercial()">+ Nouveau commercial</button>
      <button nz-button (click)="reload()">Recharger</button>
    </div>

    <nz-table [nzData]="filtered()" [nzFrontPagination]="false">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Prénom</th>
          <th># Opportunités</th>
          <th style="width:120px; text-align:right;">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let c of filtered()"
            (click)="selectCommercial.emit(c.id)"
            style="cursor:pointer;">
          <td>{{ c.lastName }}</td>
          <td>{{ c.firstName }}</td>
          <td>{{ c.opportunitiesCount }}</td>
          <td style="text-align:right;">
            <a nz-button nzDanger nzType="text"
               nz-popconfirm
               nzPopconfirmTitle="Supprimer ce commercial ?"
               (nzOnConfirm)="onDelete(c.id)"
               (click)="$event.stopPropagation()">
              Supprimer
            </a>
          </td>
        </tr>
      </tbody>
    </nz-table>
  </div>
  `
})
export class CommercialListComponent implements OnInit {
  @Output() selectCommercial = new EventEmitter<number>();
  @Output() deleteCommercial = new EventEmitter<number>();

  filter = '';
  filtered = computed(() => {
    const f = this.filter.toLowerCase().trim();
    const data = this.store.commercials();
    return !f ? data : data.filter(x =>
      x.lastName.toLowerCase().includes(f) || x.firstName.toLowerCase().includes(f));
  });

  constructor(public store: CommercialStore) {}

  async ngOnInit() { await this.store.loadList(); }
  async reload() { await this.store.loadList(); }

  onDelete(id: number) {
    this.store.deleteCommercial(id);
    this.deleteCommercial.emit(id);
  }

  newCommercial() { this.store.startCreate(); }
}
