import { CheckCircle2, Circle, CircleX } from 'lucide-react';
import type { RuleDef } from './rules';

export interface RuleViewProps {
  rule: RuleDef;
  passed: boolean;
  revealed: boolean;
  failed: boolean;
  attempts: number;
  onInsertExample: (example: string) => void;
}

export default function RuleView({
  rule,
  passed,
  revealed,
  failed,
  attempts,
  onInsertExample,
}: RuleViewProps) {
  if (!revealed) return null;

  const showHint = failed && attempts >= 2;
  const showInsert = failed && attempts >= 4;

  return (
    <li className={`rule ${passed ? 'pass' : failed ? 'fail' : ''}`}>
      <div className="rule-head">
        {passed ? (
          <CheckCircle2 size={20} aria-hidden="true" className="rule-icon pass" />
        ) : failed ? (
          <CircleX size={20} aria-hidden="true" className="rule-icon fail" />
        ) : (
          <Circle size={20} aria-hidden="true" className="rule-icon pending" />
        )}
        <div>
          <span className="rule-req">
            {rule.id}. {rule.requirement}
          </span>
          <span className="rule-status" role="status">
            {passed ? 'Passed' : failed ? 'Failed' : 'Pending'}
          </span>
        </div>
      </div>
      {!passed && (
        <>
          <span className="rule-fix">Fix: {rule.fix}</span>
          <span className="rule-snark">{rule.sarcastic}</span>
          {showHint && <span className="rule-hint">Example: {rule.example}</span>}
          {showInsert && (
            <button
              type="button"
              className="btn sample rule-insert"
              onClick={() => onInsertExample(rule.example)}
            >
              Insert example
            </button>
          )}
        </>
      )}
    </li>
  );
}
