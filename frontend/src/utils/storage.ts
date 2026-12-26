
import type { Lead } from "../types/lead";

const STORAGE_KEY = "truevalue_leads";

export const getLeads = (): Lead[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) as Lead[] : [];
  } catch {
    return [];
  }
};

export const saveLeads = (leads: Lead[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
};
