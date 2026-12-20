"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Locale = "sk"|"cs"|"en";
const dict = {
 sk: {"nav.platform":"Platforma","nav.creators":"Tvorcovia","nav.organizers":"Organizátori","nav.foodtrucks":"Gastrotrucky","nav.events":"Podujatia","nav.market":"Trhovisko","nav.pricing":"Cenník","nav.join":"Pridať sa","nav.login":"Prihlásiť sa","hero.eyebrow":"Jeden priestor. Mnoho príležitostí.","hero.title":"Prepoj svoj svet s <em>novými možnosťami.</em>","hero.desc":"KREO spája tvorcov, organizátorov, gastrotrucky a komunity. Objavuj príležitosti, prezentuj svoju značku a buduj nové spojenia.","hero.cta":"Objaviť KREO","hero.secondary":"Pozrieť možnosti","section.title":"Jedna platforma. Viac svetov.","section.desc":"Od lokálnej tvorby cez podujatia až po mobilnú gastronómiu — všetko na jednom mieste.","footer.note":"Priestor pre tvorbu, zážitky a nové spojenia."},
 cs: {"nav.platform":"Platforma","nav.creators":"Tvůrci","nav.organizers":"Organizátoři","nav.foodtrucks":"Gastro trucky","nav.events":"Akce","nav.market":"Tržiště","nav.pricing":"Ceník","nav.join":"Přidat se","nav.login":"Přihlásit se","hero.eyebrow":"Jeden prostor. Mnoho příležitostí.","hero.title":"Propoj svůj svět s <em>novými možnostmi.</em>","hero.desc":"KREO propojuje tvůrce, organizátory, gastro trucky a komunity. Objevuj příležitosti, prezentuj svou značku a buduj nová spojení.","hero.cta":"Objevit KREO","hero.secondary":"Prohlédnout možnosti","section.title":"Jedna platforma. Více světů.","section.desc":"Od lokální tvorby přes akce až po mobilní gastronomii — vše na jednom místě.","footer.note":"Prostor pro tvorbu, zážitky a nová spojení."},
 en: {"nav.platform":"Platform","nav.creators":"Creators","nav.organizers":"Organizers","nav.foodtrucks":"Food trucks","nav.events":"Events","nav.market":"Marketplace","nav.pricing":"Pricing","nav.join":"Join KREO","nav.login":"Log in","hero.eyebrow":"One space. Many opportunities.","hero.title":"Connect your world to <em>new possibilities.</em>","hero.desc":"KREO connects creators, event organizers, food trucks and communities. Discover opportunities, showcase your brand and build new connections.","hero.cta":"Explore KREO","hero.secondary":"Explore features","section.title":"One platform. Many worlds.","section.desc":"From local creators and events to mobile food experiences — all in one place.","footer.note":"A space for creativity, experiences and new connections."}
};
const Context = createContext<{locale:Locale;setLocale:(v:Locale)=>void;t:(k:string)=>string}>({locale:"sk",setLocale:()=>{},t:(k)=>k});
export function LocaleProvider({children}:{children:React.ReactNode}) {
 const [locale,setLocaleState]=useState<Locale>("sk");
 useEffect(()=>{const saved=localStorage.getItem("kreo-locale") as Locale|null;if(saved&&["sk","cs","en"].includes(saved))setLocaleState(saved)},[]);
 const setLocale=(v:Locale)=>{setLocaleState(v);localStorage.setItem("kreo-locale",v)};
 const value=useMemo(()=>({locale,setLocale,t:(k:string)=>dict[locale][k as keyof typeof dict.sk] ?? dict.sk[k as keyof typeof dict.sk] ?? k}),[locale]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export const useLocale=()=>useContext(Context);
