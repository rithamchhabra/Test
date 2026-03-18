export function createPlan(request: string) {
  return {
    summary: `Plan generated for: ${request}`,
    tasks: [
      'Analyze user prompt and identify features',
      'Generate backend and frontend tasks',
      'Assign coding/testing responsibilities',
      'Run validation checks and prepare commit'
    ]
  };
}
