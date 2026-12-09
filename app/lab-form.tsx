'use client';
import {useEffect,useState,type FormEvent} from 'react';
export function LabForm({mode}:{mode:'brittle'|'guarded'}){
 const [ready,setReady]=useState(false);
 const [submitted,setSubmitted]=useState(0);
 useEffect(()=>setReady(true),[]);
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setSubmitted(n=>n+1)}
 function receive(){setSubmitted(n=>n+1)}
 return <section className="panel" aria-labelledby="form-title">
 <div className="top"><div><p className="eyebrow">DEMO FORM</p><h2 id="form-title">Request a callback</h2></div><span data-testid="readiness" className={ready?'pill ready':'pill'}>{ready?'Interactive':'Loading JavaScript'}</span></div>
 <p>{mode==='brittle'?'The server HTML shows an enabled button immediately.':'The server HTML keeps the button disabled until React is ready.'}</p>
 <form onSubmit={submit}>
 <label htmlFor="email">Example email</label><input id="email" type="email" value="demo@example.test" readOnly />
 <button type="button" onClick={receive} disabled={mode==='guarded'&&!ready}>Send request</button>
 </form>
 <p className="outcome" role="status">{submitted===0?'No requests received.':`Requests received: ${submitted}`}</p>
 </section>
}
