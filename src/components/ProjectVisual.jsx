import { Accessibility, Bot, Network } from 'lucide-react';
import './ProjectVisual.css';

/*
 * Default illustration shown on a project card until a screenshot is added.
 * Each variant is a small, QA-themed mock: an audit checklist, a test spec, an API response.
 */
export default function ProjectVisual({ variant = 0 }) {
  const v = variant % 3;

  return (
    <div className="pv" aria-hidden="true">
      {v === 0 && (
        <div className="pv-panel">
          <div className="pv-head">
            <Accessibility size={16} /> Accessibility audit
          </div>
          <div className="pv-row"><span className="ok">✓</span> Keyboard navigation</div>
          <div className="pv-row"><span className="ok">✓</span> Responsive layout</div>
          <div className="pv-row"><span className="warn">!</span> Missing alt text</div>
          <div className="pv-row"><span className="warn">!</span> Low colour contrast</div>
        </div>
      )}

      {v === 1 && (
        <div className="pv-panel pv-code">
          <div className="pv-head">
            <Bot size={16} /> login.cy.js
          </div>
          <code>
            <span className="kw">it</span>(<span className="str">&apos;logs in&apos;</span>, () =&gt; {'{'}
          </code>
          <code>&nbsp;&nbsp;loginPage.<span className="fn">login</span>(user)</code>
          <code>&nbsp;&nbsp;cy.<span className="fn">url</span>().<span className="fn">should</span>(...)</code>
          <code>{'})'}</code>
        </div>
      )}

      {v === 2 && (
        <div className="pv-panel pv-code">
          <div className="pv-head">
            <Network size={16} /> GET /users/2 <span className="pv-status">200 OK</span>
          </div>
          <code>{'{'}</code>
          <code>&nbsp;&nbsp;<span className="str">&quot;id&quot;</span>: 2,</code>
          <code>&nbsp;&nbsp;<span className="str">&quot;email&quot;</span>: <span className="str">&quot;...&quot;</span></code>
          <code>{'}'}</code>
        </div>
      )}
    </div>
  );
}
