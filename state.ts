import { nextRevealed } from './rules';

export interface FormValues {
  name: string;
  email: string;
  category: string;
  club: string;
  role: string;
  hours: number;
  reason: string;
}

export interface WizardState {
  step: 1 | 2 | 3;
  values: FormValues;
  declaration: boolean;
  submitted: boolean;
  reference: string;
  edited: string[];
  revealed: number[];
  attempts: Record<string, number>;
}

export interface StepProps {
  values: FormValues;
  declaration: boolean;
  revealed: number[];
  attempts: Record<string, number>;
  dispatch: (action: WizardAction) => void;
}

export const emptyValues: FormValues = {
  name: '',
  email: '',
  category: '',
  club: '',
  role: '',
  hours: 5,
  reason: '',
};

export const initialState: WizardState = {
  step: 1,
  values: emptyValues,
  declaration: false,
  submitted: false,
  reference: '',
  edited: [],
  revealed: [1],
  attempts: {},
};

export const CATEGORIES = [
  'Genuine Human Being',
  'Suspected Time Traveller',
  'Previously Unregistered Enthusiast',
  'Chronic Meeting Attendee',
  'Refer Here By a Committee',
];

export const CLUBS = [
  'Society of Unnecessary Meetings',
  'Association of Pending Approvals',
  'Club for Advanced PowerPoint Engineering',
  'Department of Professional Timepass',
  'Committee for Committee Formation',
];

export const ROLES = [
  'Executive Volunteer',
  'Deputy Assistant to the Assistant',
  'Senior Junior Coordinator',
  'Official Message Reader',
  'Unpaid Strategic Contributor',
];

export const STEP_TITLES: Record<1 | 2 | 3, string> = {
  1: 'Establish Your Administrative Existence.',
  2: 'Declare Your Voluntary Obligations.',
  3: 'Accept the Consequences of Your Preferences.',
};

export type WizardAction =
  | { type: 'SET_FIELD'; field: keyof FormValues; value: string | number }
  | { type: 'NEXT' }
  | { type: 'BACK' }
  | { type: 'SET_DECLARATION'; checked: boolean }
  | { type: 'ATTEMPT'; failedIds: number[] }
  | { type: 'FILL_SAMPLE'; step: 1 | 2 | 3 }
  | { type: 'SUBMIT' }
  | { type: 'RESET' };

export function reducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case 'SET_FIELD': {
      const values = { ...state.values, [action.field]: action.value };
      return {
        ...state,
        values,
        edited: state.edited.includes(action.field)
          ? state.edited
          : [...state.edited, action.field],
        revealed: nextRevealed(values, state.revealed),
      };
    }
    case 'NEXT':
      return { ...state, step: (Math.min(3, state.step + 1) as 1 | 2 | 3) };
    case 'BACK':
      return { ...state, step: (Math.max(1, state.step - 1) as 1 | 2 | 3) };
    case 'SET_DECLARATION':
      return { ...state, declaration: action.checked };
    case 'ATTEMPT': {
      const attempts = { ...state.attempts };
      for (const id of action.failedIds) {
        attempts[id] = (attempts[id] ?? 0) + 1;
      }
      return { ...state, attempts };
    }
    case 'FILL_SAMPLE': {
      const updated = { ...state, ...sampleFor(action.step, state) };
      return { ...updated, revealed: nextRevealed(updated.values, updated.revealed) };
    }
    case 'SUBMIT': {
      const digits = Math.floor(1000 + Math.random() * 9000);
      return { ...state, submitted: true, reference: `REG-2026-${digits}` };
    }
    case 'RESET':
      return { ...initialState };
    default:
      return state;
  }
}

function sampleFor(step: 1 | 2 | 3, state: WizardState): Partial<WizardState> {
  if (step === 1) {
    return {
      values: {
        ...state.values,
        name: 'Captain Chai',
        email: 'captain@example.test',
        category: CATEGORIES[0],
      },
      edited: markEdited(state.edited, ['name', 'email', 'category']),
    };
  }
  if (step === 2) {
    return {
      values: {
        ...state.values,
        club: CLUBS[0],
        role: ROLES[1],
        hours: 6,
        reason: 'I was told there would be snacks. There were no snacks, only committee.',
      },
      edited: markEdited(state.edited, ['club', 'role', 'hours', 'reason']),
    };
  }
  return { declaration: true };
}

function markEdited(edited: string[], fields: string[]): string[] {
  return [...new Set([...edited, ...fields])];
}

export function validateStep(
  step: 1 | 2 | 3,
  values: FormValues,
  declaration: boolean
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (step === 1) {
    if (!values.name.trim()) errors.name = 'A full name is required. The Department cannot register a rumour.';
    if (!values.email.trim()) errors.email = 'An email alias is required. Carrier pigeons are no longer accepted.';
    else if (!values.email.includes('@'))
      errors.email = 'This must at least pretend to be an email address.';
    if (!values.category) errors.category = 'Please select a category. Un categorised humans cause filing incidents.';
  }
  if (step === 2) {
    if (!values.club) errors.club = 'Every applicant must belong to exactly one club. Zero clubs is not yet supported.';
    if (!values.role) errors.role = 'Please accept a role. It is voluntary, and also mandatory.';
  }
  if (step === 3) {
    if (!declaration) errors.declaration = 'The declaration is mandatory. Voluntarily.';
  }
  return errors;
}
