# KREO – nový projekt od základu

Moderný základ platformy KREO postavený na Next.js, TypeScript, Supabase a Vercel.

## Čo je pripravené
- Responzívny dizajn, animácie a navigácia.
- Jazykový prepínač SK / CZ / EN.
- Podstránky: platforma, tvorcovia, organizátori, gastrotrucky, podujatia, trhovisko, cenník, prihlásenie, registrácia a kontakt.
- Cookies panel: prijať všetky, odmietnuť všetky, nastavenia.
- Cenník s FREE 0 €, START 5 €, PLUS 22,80 €, PRO 58,80 €, BUSINESS 118,80 €, PREMIUM 238,80 €.
- Supabase klient a SQL schéma s RLS politikami.
- Bezpečné serverové API miesta pre budúce platby.
- Žiadne skutočné platby sa nespúšťajú, kým sa nedoplní konfigurácia a právne údaje.

## Lokálne spustenie
1. Nainštaluj Node.js 20 alebo novší.
2. V koreňovom priečinku spusti `npm install`.
3. Skopíruj `.env.example` na `.env.local`.
4. Doplň Supabase URL a publishable/anon kľúč. Tajné kľúče nikdy nedávaj do `NEXT_PUBLIC_*`.
5. Spusti `npm run dev`.
6. Otvor `http://localhost:3000`.

## GitHub a Vercel
- Nahraj celý obsah priečinka do nového GitHub repozitára.
- Vo Verceli importuj nový repozitár.
- Nastav rovnaké premenné prostredia ako v `.env.example`.
- Pred produkčným nasadením spusti `npm run build`.

## Bezpečnosť kľúčov
- `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY` a `STRIPE_WEBHOOK_SECRET` sú výhradne serverové tajomstvá.
- Nikdy ich nevkladaj do klientskych komponentov, `NEXT_PUBLIC_*`, GitHubu ani screenshotov.
- Supabase anon/publishable kľúč nie je tajný; bezpečnosť musí zabezpečiť RLS.
- Všetky tabuľky s osobnými údajmi musia mať správne RLS pravidlá a testy.

## Dôležité pred spustením
Toto je technický základ, nie hotová právne schválená služba. KREO zatiaľ neuvádza prevádzkovateľa ani neziskovú právnu formu. Pred verejným spustením treba doplniť skutočné identifikačné údaje, obchodné a reklamačné pravidlá, GDPR dokumenty, procesy predajcov, DSA/DAC7 posúdenie, daňové nastavenie a právnu kontrolu.

Cookies panel zatiaľ ukladá voľbu v prehliadači a poskytuje miesto pre napojenie analytických/marketingových skriptov. Žiadne nepovinné sledovacie skripty nie sú v projekte predvolene zapnuté. Pred ich pridaním treba integrovať a otestovať správcu súhlasov.

Platobné API endpointy sú bezpečnostné zábrany (fail closed), nie aktívna integrácia. Stripe Connect/Billing treba dopracovať po rozhodnutí o právnom a obchodnom modeli a po nastavení účtu.
