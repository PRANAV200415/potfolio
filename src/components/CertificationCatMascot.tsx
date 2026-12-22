import { useState } from 'react';
import { useSectionMascot } from './useSectionMascot';
import './SkillsCatMascot.css';
export function CertificationCatMascot() {
  const [ready, setReady] = useState(false);
  const root = useSectionMascot('certifications', ready);
  return <div ref={root} className="certification-cat-mascot" aria-hidden="true">
    <img src={`${import.meta.env.BASE_URL}certification-cat.png`} alt="" draggable={false}
      onLoad={() => setReady(true)} onError={() => setReady(false)} />
  </div>;
}
