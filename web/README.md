# Kvito – predstavitvena spletna stran

Ločena od aplikacije: statična stran (HTML/CSS, malo JS) in majhen Node strežnik brez odvisnosti. Na Railwayu teče kot **svoja storitev** v istem projektu kot aplikacija.

## Lokalno (PowerShell)

```powershell
cd web
npm start
# odpri http://localhost:8080
```

## Kaj je kje

| Datoteka | Vsebina |
|---|---|
| `public/index.html` | celotna stran (razdelki 01–09), ikone lucide (ISC) kot vgrajen sprite |
| `public/site.css` | slogi po CGP (robovi namesto senc, majhni radiji, mono nadnaslovi) |
| `public/tokens.css` | **kopija** `client/src/styles/tokens.css` – ob spremembi barv v aplikaciji jo prekopiraj |
| `public/theme.js`, `public/site.js` | tema (privzeto temna, kot aplikacija), mobilni meni |
| `public/img/` | posnetki aplikacije (demo podatki iz seeda) in logotipi iz CGP |
| `public/img/show/` | posnetki za razdelek »Kako deluje« (pregled, najemnine, stroški, davki) v temni in svetli temi, iz `npm run db:seed:demo -w server` |
| `server.mjs` | strežnik: v HTML, `sitemap.xml` in `robots.txt` zamenja `{{APP_URL}}`, `{{SITE_URL}}` in `{{CONTACT_EMAIL}}` z okoljskimi spremenljivkami, glave za varnost in predpomnjenje, `/health` |
| `public/sitemap.xml`, `public/robots.txt` | zemljevid strani (samo landing) in povezava nanj |
| `scripts/make-images.mjs` | ustvari `img/og-image.png` (1200×630, predogled povezave) in `img/apple-touch-icon.png` (180×180) iz CGP: `node web/scripts/make-images.mjs` (iz korena repozitorija, uporabi `sharp` iz `node_modules`) |

## Railway (ločena storitev)

Postavljeno v projektu `eloquent-dream` kot storitev **`kvito-web`** (EU, `europe-west4`), domena
`https://kvito-web-production.up.railway.app`. Nastavitve so v storitvi (Railway za nove storitve ne bere več `railway.json`;
`web/railway.json` je zapis istih vrednosti):

- Source: repozitorij Kvito, veja `main`, **Root Directory** `/web`
- Start: `node server.mjs`, healthcheck `/health`, restart ON_FAILURE (5)
- Watch paths: `/web/**` – gradi se samo ob spremembah strani
- Variables: `APP_URL` (javni naslov aplikacije brez poševnice na koncu; kasneje npr. `https://app.kvito.si`), `PORT=8080`, `NODE_ENV=production`
- `SITE_URL` (javni naslov te strani brez poševnice; absolutni URL-ji v og:image, og:url, canonical, sitemap.xml, robots.txt – ob lastni domeni npr. `https://kvito.si`)
- `CONTACT_EMAIL` (naslov v vrstici »Več kot 30 enot?« v ceniku) – `TODO(preveri)`: dokler ni nastavljen, stran pokaže nadomestni `TODO-preveri@kvito.si`

Aplikacija (`@kvita/server`) ima svoje watch paths (`/server/**`, `/client/**` …), zato spremembe v `web/` aplikacije ne zgradijo znova.
Lastna domena (`kvito.si` / `www.kvito.si`): Settings → Networking → Custom Domain, nato DNS zapisi pri registrarju.

## Odprto

- Cenik na strani (`#cenik`) sledi `docs/NAROCNINA.md`; ob spremembi cen posodobi oboje.
- `TODO(pravnik)`: pogoji uporabe in politika zasebnosti (povezave vodijo v aplikacijo).
- Kontaktni e-naslov ni objavljen, dokler domena `kvito.si` in e-pošta nista urejeni.
- Posnetki zaslonov so iz seeda; ob večjih spremembah videza jih posnemi znova.
