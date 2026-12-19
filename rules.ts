import type { FormValues } from './state';

export interface RuleDef {
  id: 1 | 2 | 3 | 4 | 5;
  step: 1 | 2;
  field: keyof FormValues;
  requirement: string;
  fix: string;
  sarcastic: string;
  example: string;
  passes: (v: FormValues) => boolean;
}

export const RULES: RuleDef[] = [
  {
    id: 1,
    step: 1,
    field: 'name',
    requirement: 'Name must have 2+ words, each 2+ letters.',
    fix: 'Use at least two words, each two letters or longer. Example: Captain Chai.',
    sarcastic: 'The Department cannot register a rumour, or a mononym.',
    example: 'Captain Chai',
    passes: (v) => {
      const words = v.name.trim().split(/\s+/).filter(Boolean);
      return words.length >= 2 && words.every((w) => w.length >= 2);
    },
  },
  {
    id: 2,
    step: 1,
    field: 'email',
    requirement: 'Email must be something@example.test.',
    fix: 'Use the format name@example.test. Other domains are not recognised.',
    sarcastic: 'Only the .test domain passes. It has, after all, been tested.',
    example: 'captain@example.test',
    passes: (v) => /^[^\s@]+@example\.test$/i.test(v.email.trim()),
  },
  {
    id: 3,
    step: 2,
    field: 'club',
    requirement: 'Any one club must be selected.',
    fix: 'Choose a club from the dropdown. Membership selects you back.',
    sarcastic: 'Zero clubs is not yet supported by the filing cabinets.',
    example: 'Society of Unnecessary Meetings',
    passes: (v) => v.club.trim() !== '',
  },
  {
    id: 4,
    step: 2,
    field: 'hours',
    requirement: 'Weekly hours must be even, from 2 to 10.',
    fix: 'Pick 2, 4, 6, 8 or 10.',
    sarcastic: 'Odd numbers suspended by the scheduling department.',
    example: '6',
    passes: (v) =>
      Number.isInteger(v.hours) && v.hours >= 2 && v.hours <= 10 && v.hours % 2 === 0,
  },
  {
    id: 5,
    step: 2,
    field: 'reason',
    requirement: 'Reason must contain the word "committee".',
    fix: 'Mention a committee somewhere in your reason. Any committee.',
    sarcastic: 'Motivation without committee is merely enthusiasm, and enthusiasm is unregulated.',
    example: 'I am here for the committee meetings.',
    passes: (v) => v.reason.toLowerCase().includes('committee'),
  },
];

export function stepRules(step: 1 | 2): RuleDef[] {
  return RULES.filter((r) => r.step === step);
}

export function nextRevealed(values: FormValues, currentRevealed: number[]): number[] {
  const revealed = new Set(currentRevealed);
  for (const rule of RULES) {
    if (!revealed.has(rule.id)) break;
    if (!rule.passes(values)) break;
    const next = RULES.find((r) => r.id === rule.id + 1);
    if (next) revealed.add(next.id);
  }
  return [...revealed];
}
