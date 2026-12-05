export interface RoadmapStep {
  phase: string;
  title: string;
  description: string;
  duration: string;
}

export interface BudgetItem {
  name: string;
  amount: number;
}

export interface Budget {
  total: number;
  currency: string;
  items: BudgetItem[];
}

export interface Plan {
  title: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationWeeks: number;
  skills: string[];
  technologies: string[];
  roadmap: RoadmapStep[];
  budget: Budget;
}

export interface SavedPlan {
  id: string;
  idea: string;
  plan: Plan;
  created_at: string;
}
