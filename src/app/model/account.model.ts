export interface Compte {
  id: string;
  type: string;
  balance: number;
  createdAt: string;
  status: string | null;
  overDraft?: number;
  interestRate?: number;
}
export interface Operation {
  id: number;
  operationDate: Date;
  montant: number;   // ✅ EXACTEMENT comme le backend
  type: 'DEBIT' | 'CREDIT';
  description: string;
}

export interface AccountDetails {
  compteId: string;
  solde: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  OperationDTOS: Operation[]; // ✅ EXACTEMENT pareil
}

