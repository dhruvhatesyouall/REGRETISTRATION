import { useEffect, useReducer, useRef, useState } from 'react';
import { initialState, reducer, type WizardAction } from './state';
import { RULES } from './rules';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import Dodge from './Dodge';
import GravityLogin from './GravityLogin';
import { useAudio } from './audio';
import { commentaryBag, departmentLines, messages } from './commentary';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [session, setSession] = useState(0);
  if (!loggedIn) return <GravityLogin enter={() => setLoggedIn(true)} />;
  return <Desk key={session} restart={() => setSession(session + 1)} />;
}

function Desk({ restart }: {restart: () => void}) {
  const [state, send] = useReducer(reducer, initialState);
  const [id] = useState(() => 'REG-' + Math.floor(100000 + Math.random()*900000));
  const [start] = useState(Date.now);
  const [elapsed, setElapsed] = useState(0);
  const [intro, setIntro] = useState(true);
  const [simple, setSimple] = useState(false);
  const [count, setCount] = useState(0);
  const last = useRef(-Infinity);
  const [dismissals, setDismissals] = useState(0);
  const [departmentCount, setDepartmentCount] = useState(0);
  const [score, setScore] = useState(0);
  const [bot, setBot] = useState(false);
  const [replies, setReplies] = useState(0);
  const [reply, setReply] = useState('');
  const [alerts, setAlerts] = useState<string[]>([]);
  const [caption, setCaption] = useState('');
  const [draw] = useState(commentaryBag);
  const audio = useAudio();
  const {step, values, submitted} = state;
  const failed = RULES.find(rule => !rule.passes(values));
  const stage = score < 3 ? 0 : score < 6 ? 1 : score < 10 ? 2 : 3;
  const banner = useRef<HTMLDivElement>(null);
  const [bannerHeight, setBannerHeight] = useState(48);
  useEffect(() => {
    const observer = new ResizeObserver(() => setBannerHeight(banner.current!.offsetHeight));
    observer.observe(banner.current!);
    const timer = setTimeout(() => setIntro(false), 1500);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, []);
  function announce(effect: Parameters<typeof audio.play>[0], line: string) {
    setCaption(line);
    audio.play(effect, effect === 'dodge' ? count : undefined);
  }
  function friction() {
    setScore(n => n+1);
    const line = draw();
    if (departmentLines.includes(line)) setDepartmentCount(n => n + 1);
    if (!simple) setAlerts(old => [...old.filter(x => x !== line), line].slice(-3));
    return line;
  }
  function dispatch(action: WizardAction) {
    if (action.type === 'BACK' || action.type === 'ATTEMPT') announce(action.type === 'BACK' ? (step === 3 ? 'confirmToReview' : 'back') : (step === 1 ? 'infoBlocked' : 'preferencesBlocked'), friction());
    if (action.type === 'NEXT') announce(step === 1 ? 'infoComplete' : 'preferencesComplete', 'Official progress revised downwards.');
    if (action.type === 'SET_DECLARATION' && action.checked) announce('stamp', 'Declaration stamped.');
    if (action.type === 'FILL_SAMPLE') audio.play('sample');
    if (action.type === 'SET_FIELD' && action.field === 'club') audio.play('club');
    if (action.type === 'SET_FIELD' && action.field === 'role') audio.play('role');
    send(action);
  }
  const props = {...state, dispatch};
  const invalidEmail = state.edited.includes('email') && !RULES[1].passes(values);
  const invalidName = state.edited.includes('name') && !RULES[0].passes(values);
  const passLine = submitted ? 'Officially approved. Unnecessarily verified.' : !failed ? 'Technically eligible. Emotionally unprepared.' : invalidEmail ? 'Digital existence disputed.' : invalidName ? 'Identity pending departmental interpretation.' : values.club ? 'Voluntary obligations successfully assigned.' : state.edited.length ? 'Membership held hostage by paperwork.' : 'Applicant existence not yet established.';
  const data = [['Name',values.name],['Club',values.club],['Role',values.role],['Membership number',id]];
  return <div style={{paddingTop:bannerHeight}}>
    <div className="banner" ref={banner}>Do not enter real personal details or passwords. This is a fictional registration simulation.</div>
    <header className="masthead"><div className="masthead-inner">
    <div className="hero-meta"><strong>REGRETISTRATION™</strong><span>FICTIONAL CLUB ENROLLMENT / FORM REG-FC/1</span></div>
    <div className="hero-body"><div><div className="agency">Department of Registration, Verification &amp; Unnecessary Complications</div>
    <h1>REGISTRATION<br/><em>SHOULD BE SIMPLE.</em></h1><p className="tagline">Our systems are fine. Are you?</p></div>
    <div className="official-stamp" aria-hidden="true"><small>DEPARTMENTAL SEAL</small><strong>DENIED</strong><span>PENDING APPROVAL</span></div></div>
    </div></header>
    {intro && <div className="toolbar">Opening the departmental register… <button onClick={() => setIntro(false)}>Skip intro</button></div>}
    <div className="toolbar"><label><input type="checkbox" checked={simple} onChange={e => setSimple(e.target.checked)}/> Enough Bureaucracy</label>
    <button aria-pressed={audio.enabled} onClick={audio.toggle}>{audio.enabled ? 'Mute audio' : 'Enable audio'}</button>
    <label>Volume <input type="range" min="0" max="1" step=".05" value={audio.volume} onChange={e => audio.setVolume(+e.target.value)}/></label></div>
    <main className="desk"><aside className="rail"><section className="official" data-progress={submitted ? 0 : [99,67,33][step-1]} title="Departmental progress is measured in remaining inconvenience."><b>Official progress · Satirical</b><strong>{submitted ? 0 : [99,67,33][step-1]}%</strong>{submitted ? 'Completion successfully reduced.' : 'Step '+step+' of '+(step-1)}</section>
    <ol className="steps">{['Info','Preferences','Confirm'].map((s,i) => <li key={s} aria-current={!submitted && step===i+1 ? 'step' : undefined}>{s} {i+1}/3</li>)}</ol>
    <section className="diagnostic"><b>USERFAULT</b><p>Simulated diagnostic. No backend exists.</p><strong>{['Professional','Defensive','Bureaucratically absurd','Institutional self-congratulation'][stage]}</strong>
    <details><summary>Investigation report</summary><p>Simulated server status · Operational<br/>Institutional confidence · 100%<br/>Evidence considered · 2%<br/>Departmental accountability · 20%<br/>Applicant interaction under review · 80%<br/>Investigation outcome · No action recommended</p></details><p>Friction score · {score}</p><button onClick={() => {setBot(!bot); if (!bot) audio.play('help');}}>{bot ? 'Close HelpBot' : 'Open HelpBot'}</button>
    {bot && <><p role="status">{reply || 'The help desk is technically staffed.'}</p><button onClick={() => {
      const line = friction();
      const answer = replies < 3 ? line : failed?.fix || (step === 3 ? 'Tick the declaration and activate Submit. Enough Bureaucracy skips the dodges.' : 'Select Proceed to continue.');
      setReply(answer); setReplies(replies+1); announce('helpReply',answer);
    }}>Ask for help</button></>}</section></aside>
    {submitted ? <section className="receipt"><small>FORM REG-FC/1 · RECEIPT</small><h2>Registration Approved!</h2><p>Against departmental expectations.</p><dl>{[...data,['Rules','5/5'],['Dodges',count],['Alerts dismissed',dismissals],['HelpBot interactions',replies],['Department-side commentary drawn',departmentCount],['Applicant-side commentary drawn',score-departmentCount],['Elapsed time',elapsed+' seconds']].map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v === '' ? 'Unassigned' : v}</dd></div>)}</dl><p>Thank you for cooperating with our inconvenience.</p><button className="btn primary" onClick={restart}>Restart</button></section> :
    step===1 ? <Step1 {...props}/> : step===2 ? <Step2 {...props}/> : <Step3 {...props}>{!failed && state.declaration && <Dodge count={count} simple={simple} last={last} move={() => {
      friction(); announce('dodge',messages[count]); setCount(count+1);
    }} submit={() => { setElapsed(Math.floor((Date.now()-start)/1000)); announce('approval','Registration approved, against departmental expectations.'); send({type:'SUBMIT'}); }}/>}</Step3>}
    <aside className="pass-column"><details open={!matchMedia('(max-width: 800px)').matches} className={'pass '+(invalidName || invalidEmail ? 'review' : '')}><summary>Live Club Pass</summary><div className="pass-inner"><div className="seal" aria-label="Department seal">DRV<br/>UC</div><strong>{values.name || 'Unissued'}</strong><p>{values.club || 'Club pending'}</p><p>{values.role || 'Role pending'}</p>{values.role && <small>Remuneration remains entirely ceremonial.</small>}
    <hr/><b>{submitted ? 'Approved' : 'Provisional'}</b>{(invalidName || invalidEmail) && <small> · Review required</small>}<p>{passLine}</p><div aria-hidden="true" className="barcode"/><code>{id}</code></div></details>
    {!simple && alerts.map(line => <div className="notice" key={line}>{line} <button aria-label={'Dismiss '+line} onClick={() => {setAlerts(alerts.filter(x=>x!==line)); setDismissals(n => n+1); audio.play('dismiss');}}>×</button></div>)}</aside></main>
    <footer><span role="status">{caption}</span><p>Form REG-FC/1 · Department of Registration, Verification &amp; Unnecessary Complications</p></footer>
  </div>;
}
