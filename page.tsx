"use client";
import Link from "next/link";
import { ArrowUpRight, Sparkles, CalendarDays, Store, Utensils, Users, Globe2 } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
const cards=[
 {icon:Sparkles,title:"Tvorcovia",desc:"Profily, portfóliá a nové príležitosti.",href:"/tvorcovia"},
 {icon:CalendarDays,title:"Organizátori",desc:"Podujatia, prihlášky a správa vystavovateľov.",href:"/organizatori"},
 {icon:Utensils,title:"Gastrotrucky",desc:"Menu, lokality a kalendár výjazdov.",href:"/gastrotrucky"},
 {icon:Store,title:"Trhovisko",desc:"Priestor pre produkty a ponuky.",href:"/trhovisko"},
 {icon:Users,title:"Komunity",desc:"Nové spojenia medzi ľuďmi a značkami.",href:"/platforma"},
 {icon:Globe2,title:"Tri jazyky",desc:"Slovenčina, čeština a angličtina.",href:"/platforma"}
];
export default function Home(){
 const {t}=useLocale();
 return <><main><section className="hero"><div className="wrap hero-grid"><div className="reveal"><div className="eyebrow">{t("hero.eyebrow")}</div><h1 dangerouslySetInnerHTML={{__html:t("hero.title")}}/><p className="hero-copy">{t("hero.desc")}</p><div className="hero-actions"><Link className="btn btn-primary" href="/platforma">{t("hero.cta")} <ArrowUpRight size={17}/></Link><Link className="btn btn-soft" href="/cennik">{t("hero.secondary")}</Link></div><p style={{fontSize:11,marginTop:30}}>TVORBA · PODUJATIA · GASTRO · KOMUNITA</p></div><div className="hero-visual reveal delay-1"><div className="visual-core">K</div><div className="visual-chip chip-a">✦ Tvorba a značky</div><div className="visual-chip chip-b">↗ Nové príležitosti</div></div></div></section><section className="section"><div className="wrap"><div className="section-head"><div><div className="eyebrow">KREO ekosystém</div><h2>{t("section.title")}</h2></div><p>{t("section.desc")}</p></div><div className="cards">{cards.map(c=><Link href={c.href} className="card reveal" key={c.title}><div className="card-icon"><c.icon size={22}/></div><h3>{c.title}<ArrowUpRight size={16} style={{display:"inline",marginLeft:8}}/></h3><p>{c.desc}</p></Link>)}</div></div></section><section className="section" style={{paddingTop:10}}><div className="wrap"><div className="card" style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:24,flexWrap:"wrap"}}><div><div className="eyebrow">Pripravené na rast</div><h2 style={{marginBottom:0}}>Tvoj ďalší krok začína v KREO.</h2></div><Link href="/registracia" className="btn btn-primary">Pridať sa <ArrowUpRight size={17}/></Link></div></div></section></main></>;
}
