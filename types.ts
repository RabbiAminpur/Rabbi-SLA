
export interface Transaction {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface MonthlyItem {
  id: string;
  title: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
}

export enum LoanType {
  GIVEN = 'GIVEN',
  TAKEN = 'TAKEN'
}

export interface Loan {
  id: string;
  person: string;
  amount: number;
  type: LoanType;
  date: string;
  status: 'PENDING' | 'PAID';
}

export interface SavingGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

export interface AppState {
  dailyExpenses: Transaction[];
  monthlyItems: MonthlyItem[];
  loans: Loan[];
  savings: SavingGoal[];
}
