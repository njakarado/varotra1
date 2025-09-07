import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { CommercialStore } from '../../store/commercial.store';

@Component({
  selector: 'app-commercial-opportunities-tab',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, NzTableModule, NzButtonModule, NzInputModule, NzPopconfirmModule],
  template: `
  <div style="display:flex; gap:12px; align-items:flex-end; margin-bottom:12px;">
    <form [formGroup]="form" (ngSubmit)="add()" style="display:flex; gap:8px; flex-wrap:wrap;">
      <input nz-input placeholder="Nom de l'opportunité" formControlName="name" />
      <input nz-input placeholder="Montant" formControlName="amount" type="number" step="0.01" />
      <button nz-button nzType="primary" [disabled]="form.invalid" htmlType="submit">Ajouter</button>
    </form>
  </div>

  <nz-table [nzData]="store.opportunitiesDraft() ?? []" [nzFrontPagination]="false">
    <thead>
      <tr>
        <th>Nom</th>
        <th>Montant</th>
        <th style="width:160px; text-align:right;">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let o of store.opportunitiesDraft() ?? []">
        <td><input nz-input [(ngModel)]="o.name" name="n{{o.id}}" /></td>
        <td><input nz-input type="number" step="0.01" [(ngModel)]="o.amount" name="a{{o.id}}" /></td>
        <td style="text-align:right;">
          <button nz-button nzType="default" (click)="save(o)">Modifier</button>
          <a nz-button nzDanger nzType="text"
             nz-popconfirm nzPopconfirmTitle="Supprimer cette opportunité ?"
             (nzOnConfirm)="remove(o.id)">Supprimer</a>
        </td>
      </tr>
    </tbody>
  </nz-table>
  `
})
export class CommercialOpportunitiesTabComponent implements OnInit {
  private fb = inject(FormBuilder);
  store = inject(CommercialStore);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    amount: [0, Validators.min(0)]
  });

  ngOnInit() {}

  async add() {
    const sel = this.store.selected();
    if (!sel || this.form.invalid) return;
    await this.store.addOpportunity({
      name: this.form.value.name!,
      amount: Number(this.form.value.amount!),
      commercialId: sel.id
    });
    this.form.reset({ name: '', amount: 0 });
  }

  async save(o: any) { await this.store.updateOpportunity(o.id, { name: o.name, amount: Number(o.amount) }); }
  async remove(id: number) { await this.store.removeOpportunity(id); }
}
