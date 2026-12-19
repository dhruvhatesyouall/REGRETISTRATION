import { useState } from 'react';
import { stepRules } from './rules';
import type { RuleDef } from './rules';
import { CLUBS, ROLES, STEP_TITLES } from './state';
import type { StepProps } from './state';
import RuleView from './RuleView';

export default function Step2({ values, revealed, attempts, dispatch }: StepProps) {
  const [localAttempts, setLocalAttempts] = useState(0);
  const rules = stepRules(2);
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
    dispatch({ type: 'SET_FIELD', field: rule.field, value: rule.field === 'hours' ? Number(example) : example });
  };

  const oddHours =
    Number.isInteger(values.hours) && values.hours % 2 !== 0;

  return (
    <section className="panel" aria-labelledby="step2-h">
      <span className="kicker">Step 2 of 3 — Voluntary Obligations</span>
      <h2 id="step2-h">{STEP_TITLES[2]}</h2>
      <p className="lede">
        Participation is entirely optional and non-refusably required. You may
        change your selections later, subject to form, queue, and mood of the
        Registrar.
      </p>

      <ol className="rulelist" aria-label="Step 2 requirements">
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
        <label htmlFor="club">
          Club <span className="req" aria-hidden="true">*</span>
        </label>
        <select
          id="club"
          value={values.club}
          aria-describedby="club-swap"
          onChange={(e) =>
            dispatch({ type: 'SET_FIELD', field: 'club', value: e.target.value })
          }
        >
          <option value="">Select a club (membership selects you back)</option>
          {CLUBS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <span className="hint swap" id="club-swap">
          Every club meets weekly. Some clubs also meet during the meeting
          about the meeting.
        </span>
      </div>

      <div className="field">
        <label htmlFor="role">
          Preferred Role <span className="req" aria-hidden="true">*</span>
        </label>
        <select
          id="role"
          value={values.role}
          aria-describedby="role-swap"
          onChange={(e) =>
            dispatch({ type: 'SET_FIELD', field: 'role', value: e.target.value })
          }
        >
          <option value="">Select a role (roles are also selected by quota)</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <span className="hint swap" id="role-swap">
          All roles are honorary, unpaid, and binding. Aapki choice hai — lekin
          choice sirf yahan tak hai.
        </span>
      </div>

      <div className="field">
        <label htmlFor="hours">
          Weekly Hours Committed
          <span className="hours-value" aria-hidden="true">
            {values.hours} h
          </span>
        </label>
        <input
          id="hours"
          type="range"
          min={1}
          max={10}
          step={1}
          value={values.hours}
          aria-describedby="hours-swap"
          aria-valuetext={`${values.hours} hours${oddHours ? ', odd, suspended' : ''}`}
          onChange={(e) =>
            dispatch({
              type: 'SET_FIELD',
              field: 'hours',
              value: Number(e.target.value),
            })
          }
        />
        <span className="hint swap" id="hours-swap">
          Hours are voluntary. The slider, however, has been pre-filled on your
          behalf by someone who has already decided.
        </span>
      </div>

      <div className="field">
        <label htmlFor="reason">Reason for Joining</label>
        <textarea
          id="reason"
          value={values.reason}
          placeholder="State your reason. Reasonable reasons only."
          aria-describedby="reason-swap"
          onChange={(e) =>
            dispatch({ type: 'SET_FIELD', field: 'reason', value: e.target.value })
          }
        />
        <span className="hint swap" id="reason-swap">
          The Department reviews all reasons in detail, i.e. never.
        </span>
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn ghost"
          onClick={() => dispatch({ type: 'BACK' })}
        >
          Back (nothing is ever erased here)
        </button>
        <button
          type="button"
          className="btn sample"
          onClick={() => dispatch({ type: 'FILL_SAMPLE', step: 2 })}
        >
          Fill sample data
        </button>
        <button type="button" className="btn primary" onClick={advance}>
          {failed.length === 0
            ? 'Proceed to Step 3'
            : `Blocked by: ${failed[0].requirement}`}
        </button>
      </div>
      <p className="hint" style={{ marginTop: '0.75rem' }}>
        {failed.length > 0
          ? 'The Proceed button is disabled until the listed requirements pass. Odd numbers remain suspended by the scheduling department.'
          : 'All requirements satisfied. Please do not gloat; it goes on your permanent record.'}
      </p>
    </section>
  );
}
