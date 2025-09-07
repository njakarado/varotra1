import { Injectable, computed, signal } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Address, AddressCreateDto, AddressUpdateDto, Commercial, CommercialCreateDraft, CommercialCreateDto, CommercialListItem, CommercialUpdateDraft, CommercialUpdateDto, Opportunity } from '../models';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CommercialStore {
  commercials = signal<CommercialListItem[]>([]);
  loadingList = signal(false);

  selectedId = signal<number | null>(null);
  selected = signal<Commercial | null>(null);
  loadingDetail = signal(false);

  isCreateMode = signal(false);

  detailDraft = signal<CommercialUpdateDraft | CommercialCreateDraft | null>(null);
  addressDraft = signal<Partial<Address> | null>(null);
  opportunitiesDraft = signal<Opportunity[] | null>(null);

  hasSelection = computed(() => this.selectedId() != null);
  selectedName = computed(() => { const s = this.selected(); return s ? `${s.firstName} ${s.lastName}` : ''; });

  constructor(private api: ApiService) {}

  async loadList() {
    this.loadingList.set(true);
    try {
      const list = await firstValueFrom(this.api.getCommercials());
      this.commercials.set(list);
    } finally {
      this.loadingList.set(false);
    }
  }

  startCreate() {
    this.isCreateMode.set(true);
    this.selectedId.set(null);
    this.selected.set(null);
    this.detailDraft.set({ lastName: '', firstName: '', email: null, phone: null });
    this.addressDraft.set(null);
    this.opportunitiesDraft.set([]);
  }

  cancelCreate() {
    this.isCreateMode.set(false);
    this.detailDraft.set(null);
  }

  async saveCreate() {
    const draft = this.detailDraft();
    if (!this.isCreateMode() || !draft) return;
    const created = await firstValueFrom(this.api.createCommercial(draft as CommercialCreateDto));
    await this.loadList();
    this.isCreateMode.set(false);
    await this.select(created.id);
  }

  async select(id: number | null) {
    this.selectedId.set(id);
    this.detailDraft.set(null);
    this.addressDraft.set(null);
    this.opportunitiesDraft.set(null);

    if (id == null) { this.selected.set(null); return; }

    this.loadingDetail.set(true);
    try {
      const full = await firstValueFrom(this.api.getCommercialById(id));
      this.selected.set(full);
      this.detailDraft.set({ lastName: full.lastName, firstName: full.firstName, email: full.email, phone: full.phone });
      this.addressDraft.set(full.address ?? null);
      this.opportunitiesDraft.set(full.opportunities ?? []);
    } finally {
      this.loadingDetail.set(false);
    }
  }

  async updateCommercial(dto: CommercialUpdateDto) {
    if (this.isCreateMode()) return this.saveCreate();
    const id = this.selectedId();
    if (id == null) return;
    await firstValueFrom(this.api.updateCommercial(id, dto));
    await this.select(id);
    await this.loadList();
  }

  async deleteCommercial(id: number) {
    await firstValueFrom(this.api.deleteCommercial(id));
    if (this.selectedId() === id) await this.select(null);
    await this.loadList();
  }

  async upsertAddress(values: Omit<Address, 'id'> | AddressUpdateDto) {
    const sel = this.selected();
    if (!sel) return;
    if (!sel.address) {
      const create: AddressCreateDto = { ...(values as Omit<Address, 'id'>), commercialId: sel.id };
      const created = await firstValueFrom(this.api.createAddress(create));
      this.addressDraft.set(created);
    } else {
      const upd: AddressUpdateDto = values as AddressUpdateDto;
      await firstValueFrom(this.api.updateAddress(sel.address.id, upd));
      await this.select(sel.id);
    }
  }
  async deleteAddress() {
    const sel = this.selected();
    if (!sel?.address) return;
    await firstValueFrom(this.api.deleteAddress(sel.address.id));
    await this.select(sel.id);
  }

  async addOpportunity(o: { name: string; amount: number; commercialId: number }) {
    const res = await firstValueFrom(this.api.createOpportunity(o));
    const list = this.opportunitiesDraft() ?? [];
    this.opportunitiesDraft.set([...list, res]);
    await this.loadList();
  }
  async updateOpportunity(id: number, dto: { name: string; amount: number }) {
    await firstValueFrom(this.api.updateOpportunity(id, dto));
    const updated = await firstValueFrom(this.api.getOpportunity(id));
    const list = (this.opportunitiesDraft() ?? []).map(x => x.id === id ? updated : x);
    this.opportunitiesDraft.set(list);
  }
  async removeOpportunity(id: number) {
    await firstValueFrom(this.api.deleteOpportunity(id));
    const list = (this.opportunitiesDraft() ?? []).filter(x => x.id !== id);
    this.opportunitiesDraft.set(list);
    await this.loadList();
  }
}
