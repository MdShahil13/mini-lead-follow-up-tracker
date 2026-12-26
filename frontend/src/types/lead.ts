
export type LeadStatus = "New" | "Contacted" | "Interested" | "Won" | "Lost";

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: LeadStatus;
  followUpDate: string;
  notes: string;
  createdAt: string;
}
