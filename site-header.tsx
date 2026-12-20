"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";

export function SiteHeader() {
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [pathname]);
  const links = [
    ["/platforma", t("nav.platform")], ["/tvorcovia", t("nav.creators")],
    ["/organizatori", t("nav.organizers")], ["/gastrotrucky", t("nav.foodtrucks")],
    ["/podujatia", t("nav.events")], ["/trhovisko", t("nav.market")], ["/cennik", t("nav.pricing")]
  ];
  return <header className="site-header"><div className="wrap nav">
    <Link href="/" className="logo"><span className="logo-mark">K</span>KREO</Link>
    <nav className="nav-links">{links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav>
    <div className="nav-right">
      <select className="lang-select" aria-label="Language" value={locale} onChange={e=>setLocale(e.target.value as "sk"|"cs"|"en")}><option value="sk">SK</option><option value="cs">CZ</option><option value="en">EN</option></select>
      <Link className="btn btn-primary" href="/registracia">{t("nav.join")}</Link>
      <button className="btn btn-soft" onClick={()=>setMenu(!menu)} aria-label="Menu">☰</button>
    </div>
    {menu && <div style={{position:"absolute",top:68,left:12,right:12,padding:18,background:"#101b2d",border:"1px solid #ffffff22",borderRadius:16,display:"grid",gap:14,zIndex:50}}>{links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}<Link href="/prihlasenie">{t("nav.login")}</Link></div>}
  </div></header>;
}
