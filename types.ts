
export type Role = 'user' | 'assistant';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}

export interface RateCalculation {
  annualExpenses: number;
  desiredSalary: number;
  taxRate: number;
  billableHoursPerWeek: number;
  weeksPerYear: number;
}
