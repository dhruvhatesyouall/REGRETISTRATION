import { useEffect, useRef, useState } from 'react';

const code = '2044';
const lanes = [47, 53, 48, 52];
const slotWidth = 8;
const clamp = (x: number) => Math.max(0, Math.min(68, x));
type Drop = { id: number; letter: string; index: number };

export default function GravityLogin({ enter }: { enter: () => void }) {
  const [opened, setOpened] = useState(false);
  const [typed, setTyped] = useState('');
  const [drops, setDrops] = useState<Drop[]>([]);
  const [slots, setSlots] = useState<string[]>(Array(4).fill(''));
  const [left, setLeft] = useState(4);
  const [message, setMessage] = useState('');
  const tray = useRef(4);
  const timers = useRef<number[]>([]);
  const serial = useRef(0);
  const dragging = useRef(false);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function move(x: number) {
    tray.current = clamp(x);
    setLeft(tray.current);
  }

  function launch(letter: string, index: number) {
    const id = serial.current++;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setDrops(old => [...old, { id, letter, index }]);
    setMessage(reduced ? 'Target landing: ' + lanes[index] + '% across the funnel.' : '');
    const timer = window.setTimeout(() => {
      timers.current = timers.current.filter(item => item !== timer);
      setDrops(old => old.filter(drop => drop.id !== id));
      const slot = Math.floor((lanes[index] - tray.current) / slotWidth);
      if (slot < 0 || slot > 3) {
        setMessage('Gravity: 1. Tray: 0. Use Drop character again.');
        return;
      }
      setSlots(old => old.map((value, i) => i === slot ? letter : value));
      setMessage(slot === index ? 'Caught in slot ' + (slot + 1) + '.' : 'Caught in slot ' + (slot + 1) + '. Order is apparently a controversial concept.');
    }, 2000);
    timers.current.push(timer);
  }

  function addDigit(digit: string) {
    if (typed.length >= code.length) return;
    launch(digit, typed.length);
    setTyped(typed + digit);
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTyped('');
    setDrops([]);
    setSlots(Array(4).fill(''));
    move(4);
    setMessage('');
  }

  return <div className="gravity-login">
    <div className="banner">Do not enter real personal details or passwords. This is a fictional registration simulation.</div>
    <main>
      <div className="login-brand">REGRETISTRATION™ / SECURITY DESK</div>
      <section className={opened ? "panel gravity-challenge" : "panel"} aria-labelledby="login-title" onKeyDown={e => {
        if (!opened || e.altKey || e.ctrlKey || e.metaKey) return;
        if (/^[0-9]$/.test(e.key) && !e.repeat) {
          e.preventDefault();
          addDigit(e.key);
        } else if (e.target instanceof HTMLButtonElement && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
          e.preventDefault();
          move(tray.current + (e.key === 'ArrowLeft' ? -2 : 2));
        }
      }}>
        <span className="kicker">Department of Unnecessary Complications</span>
        <h1 id="login-title">{opened ? 'Please enter your demo password.' : 'Log in to register.'}</h1>
        {!opened ? <>
          <label htmlFor="demo-account">Fictional account</label>
          <input id="demo-account" value="Guest Applicant" readOnly />
          <div className="actions"><button className="btn primary" onClick={() => setOpened(true)}>Open password section</button></div>
        </> : <>
          <p>Demo code <strong>{code}</strong>. Use your keyboard or tap the digits. Drag the tray to catch them in order.</p>
          <div className="gravity-keypad" aria-label="Demo password keypad">
            {Array.from({length:10}, (_, digit) => <button key={digit} type="button" autoFocus={digit === 0}
              aria-disabled={typed.length === 4} aria-label={'Drop digit ' + digit}
              onClick={() => addDigit(String(digit))}>{digit}</button>)}
          </div>
          <div className="funnel" aria-hidden="true"
            onPointerDown={e => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              const box = e.currentTarget.getBoundingClientRect();
              move((e.clientX - box.left) / box.width * 100 - 16);
            }} onPointerMove={e => {
              if (!dragging.current) return;
              const box = e.currentTarget.getBoundingClientRect();
              move((e.clientX - box.left) / box.width * 100 - 16);
            }} onLostPointerCapture={() => { dragging.current = false; }}>
            <div className="funnel-wall wall-left" /><div className="funnel-wall wall-right" />
            <i className="funnel-pin pin-one" /><i className="funnel-pin pin-two" /><i className="funnel-pin pin-three" />
            {drops.map(drop => <span key={drop.id} className="falling-letter" style={{ '--landing': lanes[drop.index] + '%', '--start': (drop.index % 2 ? 70 : 30) + '%' } as React.CSSProperties}>{drop.letter}</span>)}
            <div className="catch-tray" style={{left:left+'%'}}>{slots.map((letter,i) => <span key={i}>{letter || '\u00a0'}</span>)}</div>
          </div>
          <label htmlFor="tray-position">Move collection tray</label>
          <input id="tray-position" type="range" min="0" max="68" step="1" value={left} onChange={e => move(+e.target.value)} />
          <p>Tray slots: {slots.map(letter => letter || 'empty').join(' · ')}</p>
          <p role="status">{message}</p>
          <div className="actions">
            <button className="btn ghost" onClick={reset}>Reset tray</button>
            {Array.from(typed).map((letter,i) => <button key={i} className="btn ghost" disabled={drops.some(drop => drop.index === i)} onClick={() => launch(letter,i)}>Drop digit {i+1} again</button>)}
            <button className="btn primary" onClick={() => {
              if (drops.length) setMessage('Wait for the Department of Gravity to finish.');
              else if (typed === code && slots.join('') === code) enter();
              else setMessage('Login denied. Catch the demo digits in slots 1–4, or use the skip button.');
            }}>Log in</button>
          </div>
          <button className="btn mercy" onClick={enter}>We forgive your incompetence, Not everyone is skilled!!</button>
        </>}
      </section>
    </main>
  </div>;
}
