export type Mode = 'normal' | 'problem' | 'defended';
export type Stage = 'request' | 'check' | 'database' | 'response';
export type Event = { stage: Stage; text: string };
export type Example = { request: string; check: string; db: string; response: string; detail: string };
export function simulate(example: Example, skipDatabase = false): Event[] {
  return [
    { stage: 'request', text: example.request },
    { stage: 'check', text: example.check },
    ...(skipDatabase ? [] : [{ stage: 'database' as const, text: example.db }]),
    { stage: 'response', text: example.response },
  ];
}
