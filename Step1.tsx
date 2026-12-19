import { useState } from 'react';
import { stepRules } from './rules';
import type { RuleDef } from './rules';
import { CATEGORIES, STEP_TITLES } from './state';
import type { StepProps } from './state';
import RuleView from './RuleView';

export default function Step1({ values, revealed, attempts, dispatch }: StepProps) {
  const [localAttempts, setLocalAttempts] = useState(0);
  const rules = stepRules(1);
  const failed = rules.filter((r) => !r.passes(values));

  const advance = () => {
    if (failed.length === 0) {
      dispatch({ type: 'NEXT' });
    } else {
      dispatch({ type: 'ATTEMPT', failedIds: failed.map((r) => r.id) });
      setLocalAttempts((a) => a + 1);
    }
  };

  const insertExample = (rule: RuleDef, example: string) => {
    dispatch({ type: 'SET_FIELD', field: rule.field, value: example });
  };

  return (
    <section className="panel" aria-labelledby="step1-h">
      <span className="kicker">Step 1 of 3 — Identity</span>
      <h2 id="step1-h">{STEP_TITLES[1]}</h2>
      <p className="lede">
        All fields are mandatory. The Department reminds you that you agreed to
        this by existing within reading distance of this form.
      </p>

      <ol className="rulelist" aria-label="Step 1 requirements">
        {rules.map((rule) => {
          const isRevealed = revealed.includes(rule.id);
          return (
            <RuleView
              key={rule.id}
              rule={rule}
              passed={rule.passes(values)}
              revealed={isRevealed}
              failed={localAttempts > 0 && failed.some((f) => f.id === rule.id)}
              attempts={attempts[rule.id] ?? 0}
              onInsertExample={(ex) => insertExample(rule, ex)}
            />
          );
        })}
      </ol>

      <div className="field">
        <label htmlFor="name">
          Full Name <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={values.name}
          placeholder="captain@example.test"
          aria-describedby="name-swap"
          onChange={(e) =>
            dispatch({ type: 'SET_FIELD', field: 'name', value: e.target.value })
          }
        />
        <span className="hint swap" id="name-swap">
          <strong>Field labels are authoritative.</strong> Placeholder hints
          were assigned by a different department. Actually wants: a full name,
          e.g. <em>Captain Chai</em>.
        </span>
      </div>

      <div className="field">
        <label htmlFor="email">
          Email Alias <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          type="text"
          value={values.email}
          placeholder="Captain Chai"
          aria-describedby="email-swap"
          onChange={(e) =>
            dispatch({ type: 'SET_FIELD', field: 'email', value: e.target.value })
          }
        />
        <span className="hint swap" id="email-swap">
          <strong>Field labels are authoritative.</strong> Placeholder hints
          were assigned by a different department. Actually wants: an email
          alias, e.g. <em>captain@example.test</em>.
        </span>
      </div>

      <div className="field">
        <label htmlFor="category">
          Category <span className="req" aria-hidden="true">*</span>
        </label>
        <select
          id="category"
          value={values.category}
          aria-describedby="category-swap"
          onChange={(e) =>
            dispatch({ type: 'SET_FIELD', field: 'category', value: e.target.value })
          }
        >
          <option value="">Please select one (selection is compulsory)</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <span className="hint swap" id="category-swap">
          Categorisation helps the Department file you faster and question you
          slower.
        </span>
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn sample"
          onClick={() => dispatch({ type: 'FILL_SAMPLE', step: 1 })}
        >
          Fill sample data
        </button>
        <button type="button" className="btn primary" onClick={advance}>
          {failed.length === 0
            ? 'Proceed to Step 2'
            : `Blocked by: ${failed[0].requirement}`}
        </button>
      </div>
      <p className="hint" style={{ marginTop: '0.75rem' }}>
        {failed.length > 0
          ? 'The Proceed button is disabled until the listed requirements pass. The Department appreciates your patience and does not require it.'
          : 'All requirements satisfied. The Department is, frankly, suspicious.'}
      </p>
    </section>
  );
}
