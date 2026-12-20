import Link from "next/link";
import { ArrowUpRight, Sparkles, CalendarDays, Store, Utensils, Users, Globe2 } from "lucide-react";
const features=[
 {icon:Sparkles,title:"Profily a značky",desc:"Predstav svoju tvorbu, služby alebo gastronomický koncept v profesionálnom profile."},
 {icon:CalendarDays,title:"Podujatia a príležitosti",desc:"Objavuj trhy, festivaly a akcie. Organizátori spravujú prihlášky na jednom mieste."},
 {icon:Utensils,title:"Gastrotrucky",desc:"Prezentuj menu, lokalitu, kalendár výjazdov a dostupnosť svojho food trucku."},
 {icon:Store,title:"Trhovisko",desc:"Katalógy produktov a ponúk s priestorom pre budúce objednávky."},
 {icon:Users,title:"Komunity",desc:"Prepájaj tvorcov, návštevníkov, značky a organizátorov."},
 {icon:Globe2,title:"Viac jazykov",desc:"Platforma pripravená pre slovenské, české a anglické prostredie."}
];
export function MarketingPage({title,description}:{title:string;description:string}){
 return <><section className="page-hero"><div className="wrap reveal"><div className="eyebrow">KREO / {title}</div><h1>{title}<br/><em>na jednom mieste.</em></h1><p style={{maxWidth:680,fontSize:17}}>{description}</p><div className="hero-actions"><Link className="btn btn-primary" href="/registracia">Vytvoriť profil <ArrowUpRight size={17}/></Link><Link className="btn btn-soft" href="/cennik">Pozrieť cenník</Link></div></div></section><section className="section"><div className="wrap"><div className="section-head"><div><div className="eyebrow">Možnosti platformy</div><h2>Všetko dôležité<br/>v jednom ekosystéme.</h2></div><p>Jednotlivé časti KREO sa postupne prepoja do jedného používateľského účtu.</p></div><div className="cards">{features.map((f)=><article className="card reveal" key={f.title}><div className="card-icon"><f.icon size={22}/></div><h3>{f.title}</h3><p>{f.desc}</p></article>)}</div></div></section></>;
}
