import { useSyncExternalStore } from 'react';
import { messages } from './commentary';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const subscribe = (fn: () => void) => {
  motion.addEventListener('change', fn);
  return () => motion.removeEventListener('change', fn);
};
const positions = [[100,0],[0,100],[100,100],[50,50],[0,0]];
export default function Dodge({count, simple, last, move, submit}: {
  count: number; simple: boolean; last: React.MutableRefObject<number>; move: () => void; submit: () => void;
}) {
  const reduced = useSyncExternalStore(subscribe, () => motion.matches);
  const [x,y] = positions[reduced || simple || count === 0 ? 4 : count - 1];
  function dodge() {
    if (performance.now() - last.current < 700 || count >= 5) return;
    last.current = performance.now();
    move();
  }
  return <><div className="arena"><button className="btn primary" style={{
    left: x+'%', top: y+'%', transform: 'translate(-'+x+'%, -'+y+'%) rotate('+(count === 3 && !simple && !reduced ? -2 : 0)+'deg)'
  }} onPointerEnter={e => { if (e.pointerType === 'mouse' && !reduced && !simple) dodge(); }}
    onClick={() => { if (simple || count === 5) submit(); else dodge(); }}>
    {simple ? 'Submit registration' : count === 5 ? 'FINE. SUBMIT.' : reduced ? 'Confirm ('+count+'/5)' : 'Submit registration'}
  </button></div><p role="status">{messages[count-1]}</p></>;
}
