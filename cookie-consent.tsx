"use client";
import { useEffect, useState } from "react";
type Choice={necessary:true;analytics:boolean;marketing:boolean;updatedAt:string};
export function CookieConsent(){
 const [choice,setChoice]=useState<Choice|null>(null);
 const [open,setOpen]=useState(false);
 const [analytics,setAnalytics]=useState(false);
 const [marketing,setMarketing]=useState(false);
 useEffect(()=>{try{const raw=localStorage.getItem("kreo-cookie-consent");if(raw)setChoice(JSON.parse(raw))}catch{}},[]);
 function save(a:boolean,m:boolean){const next:Choice={necessary:true,analytics:a,marketing:m,updatedAt:new Date().toISOString()};localStorage.setItem("kreo-cookie-consent",JSON.stringify(next));setChoice(next);setOpen(false)}
 if(choice&&!open)return <button onClick={()=>setOpen(true)} style={{position:"fixed",bottom:12,right:12,zIndex:70,background:"#101b2d",color:"white",border:"1px solid #ffffff33",borderRadius:30,padding:"9px 13px",fontSize:11}}>Nastavenia cookies</button>;
 return <div className="cookie-backdrop" role="dialog" aria-modal="true" aria-label="Nastavenia cookies"><div className="cookie-box">
  <div className="eyebrow">Vaše súkromie</div><h3>Cookies podľa vašich pravidiel.</h3>
  <p>Používame nevyhnutné cookies na fungovanie stránky. Analytické a marketingové cookies sú voliteľné a bez vášho súhlasu sa nespúšťajú. Svoj výber môžete neskôr zmeniť.</p>
  {open&&<div className="cookie-settings"><label><input type="checkbox" checked readOnly/> Nevyhnutné – vždy aktívne</label><label><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)}/> Analytické cookies</label><label><input type="checkbox" checked={marketing} onChange={e=>setMarketing(e.target.checked)}/> Marketingové cookies</label></div>}
  <div className="cookie-actions"><button className="btn btn-primary" onClick={()=>save(true,true)}>Prijať všetky</button><button className="btn btn-soft" onClick={()=>save(false,false)}>Odmietnuť všetky</button><button className="btn btn-soft" onClick={()=>setOpen(!open)}>{open?"Zavrieť nastavenia":"Nastaviť cookies"}</button>{open&&<button className="btn btn-soft" onClick={()=>save(analytics,marketing)}>Uložiť výber</button>}</div>
 </div></div>;
}
