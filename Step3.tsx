import type { ReactNode } from 'react';
import { STEP_TITLES } from './state';
import type { StepProps } from './state';

export default function Step3({
  values,
  declaration,
  dispatch,
  children,
}: Omit<StepProps, 'revealed' | 'attempts'> & { children: ReactNode }) {
  return (
    <section className="panel" aria-labelledby="step3-h">
      <span className="kicker">Step 3 of 3 — Consequences</span>
      <h2 id="step3-h">{STEP_TITLES[3]}</h2>
      <p className="lede">
        Please review your details below. Corrections are permitted now and
        theoretically never again.
      </p>

      <table className="summary">
        <caption className="hint" style={{ textAlign: 'left', marginBottom: '0.5rem' }}>
          Summary of declared particulars, as entered by you and interpreted by
          us.
        </caption>
        <tbody>
          <tr>
            <th scope="row">Full Name</th>
            <td>{values.name || <em>(to be improvised later)</em>}</td>
          </tr>
          <tr>
            <th scope="row">Email Alias</th>
            <td>{values.email || <em>(pending)</em>}</td>
          </tr>
          <tr>
            <th scope="row">Category</th>
            <td>{values.category || <em>(uncategorised, a filing risk)</em>}</td>
          </tr>
          <tr>
            <th scope="row">Club</th>
            <td>{values.club || <em>(clubless)</em>}</td>
          </tr>
          <tr>
            <th scope="row">Role</th>
            <td>{values.role || <em>(roleless)</em>}</td>
          </tr>
          <tr>
            <th scope="row">Weekly Hours</th>
            <td>{values.hours} hours (voluntarily pre-committed)</td>
          </tr>
          <tr>
            <th scope="row">Reason</th>
            <td>{values.reason || <em>(no reason given, which is itself noted)</em>}</td>
          </tr>
        </tbody>
      </table>

      <div className="declaration">
        <h3>Parody Declaration</h3>
        <label htmlFor="declaration">
          <input
            id="declaration"
            type="checkbox"
            checked={declaration}
            
            
            onChange={(e) =>
              dispatch({ type: 'SET_DECLARATION', checked: e.target.checked })
            }
          />
          <span>
            I declare that all information above is fictional, that I am not a
            real person within the meaning of this form, and that I accept all
            consequences, meetings, and sub-committees arising therefrom —
            voluntarily, under mild duress, as is tradition.
          </span>
        </label>
        
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn ghost"
          onClick={() => dispatch({ type: 'BACK' })}
        >
          Back (your details remain untouched, as promised)
        </button>
        <button
          type="button"
          className="btn sample"
          onClick={() => dispatch({ type: 'FILL_SAMPLE', step: 3 })}
        >
          Fill sample data
        </button>
      </div>
      {children}
      <p className="hint" style={{ marginTop: '0.75rem' }}>
        Submission is final, except when it is reviewed, appealed, forwarded,
        or lost.
      </p>
    </section>
  );
}
