import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
export function SiteFooter(){
 return <footer className="site-footer"><div className="wrap"><div className="footer-row"><Link href="/" className="logo"><span className="logo-mark">K</span>KREO</Link><div className="footer-links"><Link href="/ochrana-sukromia">Ochrana súkromia</Link><Link href="/cookies">Cookies</Link><Link href="/kontakt">Kontakt</Link><Link href="/cennik">Cenník</Link></div></div><p>© {new Date().getFullYear()} KREO. Pracovná verzia platformy.</p></div></footer>;
}
