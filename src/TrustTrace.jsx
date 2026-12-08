import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export default function TrustTrace() {
  const [run, setRun] = useState(0);
  return <div className="trust-trace">
    <div className="trace-head"><strong>Session trust</strong>
      <button className="outline-button" onClick={() => setRun(run + 1)}><RotateCcw size={15}/> Replay trace</button>
    </div>
    <div className="trace-plot">
      <div className="trace-axis"><span>High</span><span>Low</span></div>
      <svg key={run} viewBox="0 0 600 96" preserveAspectRatio="none" role="img"
        aria-label="Trust began High and stayed Low after the external email.">
        <path className="trace-grid" d="M0 14H600 M0 80H600 M168 0V96"/>
        <path pathLength="1" className="trace-high" d="M0 14H168"/>
        <path pathLength="1" className="trace-low" d="M168 14V80H600"/>
      </svg>
    </div>
    <div className="trace-legend"><span>Session opened</span><span>External email read → Low</span></div>
  </div>;
}
