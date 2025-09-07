import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { CommercialStore } from '../../store/commercial.store';

@Component({
  selector: 'app-commercial-address-tab',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzFormModule, NzInputModule, NzButtonModule],
  template: `
  <form [formGroup]="form" (ngSubmit)="save()" style="max-width:720px; display:grid; grid-template-columns:1fr 1fr; gap:12px;">
    <label nz-form-item style="grid-column: span 2;">
      <span nz-form-label>Adresse</span>
      <input nz-input id="street1" formControlName="street1" />
    </label>

    <label nz-form-item style="grid-column: span 2;">
      <span nz-form-label>Complément</span>
      <input nz-input id="street2" formControlName="street2" />
    </label>

    <label nz-form-item>
      <span nz-form-label>Code postal</span>
      <input nz-input  id="zipCode" formControlName="zipCode" />
    </label>

    <label nz-form-item>
      <span nz-form-label>Ville</span>
      <input nz-input  id="city" formControlName="city" />
    </label>

    <label nz-form-item style="grid-column: span 2;">
      <span nz-form-label>Pays</span>
      <input nz-input id="country"  formControlName="country" />
    </label>

    <div style="grid-column: span 2; display:flex; gap:8px; justify-content:flex-end; margin-top:8px;">
      <button nz-button type="button" (click)="reset()">Annuler</button>
      <button nz-button nzType="primary" [disabled]="form.invalid" htmlType="submit">
        {{ hasAddress ? 'Mettre à jour' : 'Créer' }}
      </button>
      <button nz-button nzDanger type="button" *ngIf="hasAddress" (click)="remove()">Supprimer</button>
    </div>
  </form>
  `
})
export class CommercialAddressTabComponent implements OnInit {
  private fb = inject(FormBuilder);
  store = inject(CommercialStore);

  get hasAddress() { return !!this.store.addressDraft(); }

  form = this.fb.group({
    street1: this.fb.nonNullable.control('', { validators: [Validators.required] }),
    street2: this.fb.control<string | null>(null),
    zipCode: this.fb.nonNullable.control('', { validators: [Validators.required] }),
    city: this.fb.nonNullable.control('', { validators: [Validators.required] }),
    country: this.fb.nonNullable.control('FR', { validators: [Validators.required] })
  });

  ngOnInit() {
    const a = this.store.addressDraft();
    if (a) this.form.patchValue({
      street1: a.street1 ?? '',
      street2: a.street2 ?? null,
      zipCode: a.zipCode ?? '',
      city: a.city ?? '',
      country: a.country ?? 'FR'
    });

    this.form.valueChanges.subscribe(v => {
      this.store.addressDraft.set({ ...(this.store.addressDraft() ?? {}), ...v });
    });
  }

  reset() {
    const a = this.store.addressDraft();
    if (a) {
      this.form.reset({
        street1: a.street1 ?? '',
        street2: a.street2 ?? null,
        zipCode: a.zipCode ?? '',
        city: a.city ?? '',
        country: a.country ?? 'FR'
      });
    }
  }

  async save() {
    const sel = this.store.selected();
    if (!sel) return;
    const values = this.form.getRawValue();
    if (this.hasAddress) {
      await this.store.upsertAddress(values);
    } else {
      await this.store.upsertAddress({ ...values, commercialId: sel.id });
    }
  }

  async remove() { await this.store.deleteAddress(); }
}
