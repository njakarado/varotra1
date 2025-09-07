export interface CommercialListItem {
  id: number;
  lastName: string;
  firstName: string;
  opportunitiesCount: number;
}

export interface Commercial {
  id: number;
  lastName: string;
  firstName: string;
  email: string | null;
  phone: string | null;
  address: Address | null;
  opportunities: Opportunity[];
}

export interface Address {
  id: number;
  street1: string;
  street2: string | null;
  zipCode: string;
  city: string;
  country: string;
  commercialId: number;
}

export interface Opportunity {
  id: number;
  name: string;
  amount: number;
  commercialId: number;
}

type CommercialBaseFields = Pick<Commercial, 'lastName' | 'firstName' | 'email' | 'phone'>;

export type CommercialUpdateDraft = CommercialBaseFields;
export type CommercialCreateDraft = CommercialBaseFields;

export type CommercialUpdateDto = CommercialUpdateDraft;
export type CommercialCreateDto = CommercialCreateDraft;

export type AddressCreateDto = Omit<Address, 'id'>;
export type AddressUpdateDto = Omit<Address, 'id' | 'commercialId'>;

export type OpportunityCreateDto = Omit<Opportunity, 'id'>;
export type OpportunityUpdateDto = Omit<Opportunity, 'id' | 'commercialId'>;
