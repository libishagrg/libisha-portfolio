import { Bug, CircleCheck, Circle } from 'lucide-react';
import './TestRunnerVisual.css';

/*
 * Decorative, QA-themed illustration: a mock test-runner window plus a bug ticket.
 * It is purely visual (hidden from screen readers) and not a real test report.
 */
const TESTS = [
  { name: 'user can log in with valid credentials', status: 'pass' },
  { name: 'shows error for locked-out user', status: 'pass' },
  { name: 'adds product to cart', status: 'pass' },
  { name: 'completes checkout flow', status: 'pass' },
  { name: 'rejects empty postal code', status: 'fail' },
];

export default function TestRunnerVisual() {
  const passed = TESTS.filter((t) => t.status === 'pass').length;
  const failed = TESTS.length - passed;

  return (
    <div className="runner" aria-hidden="true">
      <div className="runner-window">
        <div className="runner-bar">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
          <span className="runner-file">checkout.cy.js</span>
        </div>

        <div className="runner-body">
          <p className="runner-suite">Checkout flow</p>
          <ul>
            {TESTS.map((test, i) => (
              <li
                key={test.name}
                className={`runner-test ${test.status}`}
                style={{ animationDelay: `${0.3 + i * 0.25}s` }}
              >
                {test.status === 'pass' ? <CircleCheck size={16} /> : <Circle size={16} />}
                <span>{test.name}</span>
              </li>
            ))}
          </ul>

          <div className="runner-summary">
            <span className="pass">{passed} passing</span>
            <span className="fail">{failed} failing</span>
          </div>
        </div>
      </div>

      <div className="bug-card">
        <div className="bug-card-head">
          <Bug size={16} />
          <span>BUG-042</span>
          <span className="bug-priority">High</span>
        </div>
        <p className="bug-title">Checkout accepts empty postal code</p>
        <p className="bug-meta">Steps to reproduce · Expected vs actual · Screenshot</p>
      </div>
    </div>
  );
}
