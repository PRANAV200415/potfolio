import { useState } from 'react';
import { useSectionMascot } from './useSectionMascot';
import './SkillsCatMascot.css';
export function SkillsCatMascot() {
  const [ready, setReady] = useState(false);
  const root = useSectionMascot('skills', ready);
  return <div ref={root} className="skills-cat-mascot" aria-hidden="true">
    <img src={`${import.meta.env.BASE_URL}skills-cat.png`} alt="" draggable={false}
      onLoad={() => setReady(true)} onError={() => setReady(false)} />
  </div>;
}
