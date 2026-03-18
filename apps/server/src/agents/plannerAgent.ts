export type PlannerResult = {
  summary: string;
  tasks: string[];
  milestones: string[];
  createdAt: string;
};

export function createPlan(request: string): PlannerResult {
  return {
    summary: `Execution plan for: ${request}`,
    tasks: [
      'Analyze prompt intent and derive feature requirements',
      'Generate impacted files and architecture changes',
      'Implement code with incremental commits',
      'Run lint/build/tests and capture output',
      'Prepare PR summary with rollout checklist'
    ],
    milestones: [
      'M1: Scope finalized',
      'M2: Core implementation complete',
      'M3: Validation passed',
      'M4: Ready for GitHub push/deploy'
    ],
    createdAt: new Date().toISOString()
  };
}
