import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environment';
import { Address, AddressCreateDto, AddressUpdateDto, Commercial, CommercialCreateDto, CommercialListItem, CommercialUpdateDto, Opportunity, OpportunityCreateDto, OpportunityUpdateDto } from '../models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}
  getCommercials() { return this.http.get<CommercialListItem[]>(`${this.base}/commercials`); }
  getCommercialById(id: number) { return this.http.get<Commercial>(`${this.base}/commercials/${id}`); }
  createCommercial(dto: CommercialCreateDto) { return this.http.post<Commercial>(`${this.base}/commercials`, dto); }
  updateCommercial(id: number, dto: CommercialUpdateDto) { return this.http.put<void>(`${this.base}/commercials/${id}`, dto); }
  deleteCommercial(id: number) { return this.http.delete<void>(`${this.base}/commercials/${id}`); }
  getAddressByCommercial(commercialId: number) { return this.http.get<Address>(`${this.base}/addresses/${commercialId}`); }
  createAddress(dto: AddressCreateDto) { return this.http.post<Address>(`${this.base}/addresses`, dto); }
  updateAddress(id: number, dto: AddressUpdateDto) { return this.http.put<void>(`${this.base}/addresses/${id}`, dto); }
  deleteAddress(id: number) { return this.http.delete<void>(`${this.base}/addresses/${id}`); }
  getOpportunitiesByCommercial(commercialId: number) { return this.http.get<Opportunity[]>(`${this.base}/opportunities/by-commercial/${commercialId}`); }
  getOpportunity(id: number) { return this.http.get<Opportunity>(`${this.base}/opportunities/${id}`); }
  createOpportunity(dto: OpportunityCreateDto) { return this.http.post<Opportunity>(`${this.base}/opportunities`, dto); }
  updateOpportunity(id: number, dto: OpportunityUpdateDto) { return this.http.put<void>(`${this.base}/opportunities/${id}`, dto); }
  deleteOpportunity(id: number) { return this.http.delete<void>(`${this.base}/opportunities/${id}`); }
}