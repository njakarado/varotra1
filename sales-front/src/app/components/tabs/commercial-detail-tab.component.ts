import { Component, OnInit, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { CommercialStore } from '../../store/commercial.store';

@Component({
  selector: 'app-commercial-detail-tab',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzFormModule, NzInputModule, NzButtonModule],
  template: `
  <form [formGroup]="detailForm" (ngSubmit)="save()"
        style="max-width:720px; display:grid; grid-template-columns:1fr 1fr; gap:12px;">
    <label nz-form-item>
      <span nz-form-label>Nom</span>
      <input nz-input formControlName="lastName" />
    </label>

    <label nz-form-item>
      <span nz-form-label>Prénom</span>
      <input nz-input formControlName="firstName" />
    </label>

    <label nz-form-item style="grid-column: span 2;">
      <span nz-form-label>Email</span>
      <input nz-input formControlName="email" />
    </label>

    <label nz-form-item style="grid-column: span 2;">
      <span nz-form-label>Téléphone</span>
      <input nz-input formControlName="phone" />
    </label>

    <div style="grid-column: span 2; display:flex; gap:8px; justify-content:flex-end; margin-top:8px;">
      <button nz-button type="button" (click)="reset()">Annuler</button>
      <button nz-button nzType="primary" [disabled]="detailForm.invalid" htmlType="submit">
        {{ store.isCreateMode() ? 'Créer' : 'Enregistrer' }}
      </button>
    </div>
  </form>
  `
})
export class CommercialDetailTabComponent implements OnInit {
  private fb = inject(FormBuilder);
  store = inject(CommercialStore);
  detailForm : FormGroup
  
  constructor( ) {
     this.detailForm = this.fb.group({
    lastName:  ['', Validators.required],
    firstName:  ['', Validators.required],
    email: [''],
    phone: ['']
  });
  effect(() => {
    const d = this.store.detailDraft(); // signal read => relance quand ça change
    if (!d) return;
    this.detailForm.patchValue(
      {
        lastName: d?.lastName ?? '',
        firstName: d?.firstName ?? '',
        email: d?.email ?? null,
        phone: d?.phone ?? null
      },
      { emitEvent: false } // évite de re-déclencher valueChanges
    );
  });
}




  ngOnInit() {
    this.detailForm.valueChanges.subscribe(() => {
      this.store.detailDraft.set(this.detailForm.getRawValue());
    });
 
  }

  reset() {
    const d = this.store.detailDraft();
    if (d) {
      this.detailForm.reset({
        lastName: d.lastName ?? '',
        firstName: d.firstName ?? '',
        email: d.email ?? null,
        phone: d.phone ?? null
      });
    }
  }

  async save() {
    if (this.detailForm.invalid) return;
    const values = this.detailForm.getRawValue();
    if (this.store.isCreateMode()) {
      this.store.detailDraft.set(values);
      await this.store.saveCreate();
    } else {
      await this.store.updateCommercial(values);
    }
  }
}
