import { useState } from 'react';
import { useSectionMascot } from './useSectionMascot';
import './ProjectCatMascot.css';
export function ProjectCatMascot() {
  const [loaded, setLoaded] = useState(0);
  const [failed, setFailed] = useState(false);
  const root = useSectionMascot('projects', loaded === 2 && !failed);
  return <div ref={root} className="project-cat-mascot" aria-hidden="true" hidden={failed}>
    <img src={`${import.meta.env.BASE_URL}project-cat.png`} className="project-cat-character" alt="" draggable={false}
      onLoad={() => setLoaded(n => n + 1)} onError={() => setFailed(true)} />
    <img src={`${import.meta.env.BASE_URL}cat-speech.png`} className="project-cat-speech" alt="" draggable={false}
      onLoad={() => setLoaded(n => n + 1)} onError={() => setFailed(true)} />
  </div>;
}
