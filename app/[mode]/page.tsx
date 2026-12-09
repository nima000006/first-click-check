import {notFound} from 'next/navigation';
import {LabForm} from '../lab-form';
export function generateStaticParams(){return [{mode:'brittle'},{mode:'guarded'}]}
export default async function Page({params}:{params:Promise<{mode:string}>}){
 const {mode}=await params;
 if(mode!=='brittle'&&mode!=='guarded') notFound();
 return <>
 <header><div className="eyebrow">FRONTEND LAB / 01</div><h1>First Click <span>Check</span></h1><p>A button can look ready before its React event handler exists.</p></header>
 <nav aria-label="Demo variants"><a href="/brittle" aria-current={mode==='brittle'?'page':undefined}>01 / Brittle</a><a href="/guarded" aria-current={mode==='guarded'?'page':undefined}>02 / Guarded</a></nav>
 <LabForm mode={mode}/>
 <footer>Local demonstration. No email or data is sent.</footer>
 </>;
}
