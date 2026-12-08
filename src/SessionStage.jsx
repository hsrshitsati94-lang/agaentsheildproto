import { lazy, Suspense, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Layers3, Maximize2, Pause, Play, X } from 'lucide-react';

const Scene = lazy(() => import('./Scene.jsx'));

function Instrument({ light, paused, exploded }) {
  return (
    <div className="instrument">
      <div className="instrument-dial" aria-hidden="true" />
      <Suspense fallback={<div className="scene-fallback"><i/><i/><i/><b/></div>}>
        <Scene light={light} paused={paused} exploded={exploded}/>
      </Suspense>
    </div>
  );
}

export default function SessionStage({ light, inspect }) {
  const dialog = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [exploded, setExploded] = useState(false);

  function expand() {
    dialog.current.showModal();
    setExpanded(true);
  }

  const layersControl = (
    <button className="stage-control" onClick={() => setExploded(!exploded)} aria-pressed={exploded}
      aria-label="Separate layers" title="Separate layers"><Layers3 size={16}/></button>
  );

  const pauseControl = (
    <button className="stage-control" onClick={() => setPaused(!paused)}
      aria-label={paused ? 'Resume rotation' : 'Pause rotation'}>
      {paused ? <Play size={16}/> : <Pause size={16}/>}
    </button>
  );

  return <>
    <section className="hero-card session-stage">
      <div className="hero-pointer-glow" aria-hidden="true"/>
      <div className="hero-copy">
        <div className="hero-tag"><span/> EXAMPLE SESSION · AS-2048</div>
        <h1>Invoice<br/><em>review.</em></h1>
        <p>An external email lowered session trust. See why the agent’s next outbound request was blocked.</p>
        <button className="primary-button" onClick={inspect}>Inspect blocked call <ArrowUpRight size={17}/></button>
        <a className="feed-jump" href="#activity"><ArrowDown size={16}/> Live feed</a>
      </div>
      <div className="hero-visual">
        <div className="scene-glow"/>
        {!expanded && <Instrument light={light} paused={paused} exploded={exploded}/>}
        <div className="stage-toolbar"><span>Drag to rotate</span>{layersControl}{pauseControl}
          <button className="stage-control" onClick={expand} aria-label="Expand 3D view"><Maximize2 size={16}/></button>
        </div>
      </div>
    </section>
    <dialog className="stage-dialog" ref={dialog} aria-label="Full-screen decision layer"
      onClose={() => setExpanded(false)}>
      {expanded && <Instrument light={light} paused={paused} exploded={exploded}/>}
      <div className="stage-toolbar"><span>prototype · Drag to rotate</span>{layersControl}{pauseControl}
        <button autoFocus className="stage-control" onClick={() => dialog.current.close()} aria-label="Close 3D view"><X size={20}/></button>
      </div>
    </dialog>
  </>;
}
