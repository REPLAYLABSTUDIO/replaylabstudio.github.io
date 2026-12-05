# Sito replaylabstudio.com

Sito statico di **Replay Lab Studio**, **in inglese** (lingua predefinita del progetto, decisa il 05/12/2026). HTML, CSS e un minimo di JS: niente framework, niente build, niente cookie, niente script esterni. Pronto per GitHub Pages.

## Come vederlo in locale
Apri `index.html` con un doppio clic: si apre nel browser e i link tra le pagine funzionano (i percorsi sono tutti relativi).

## File
| File | Cosa contiene |
|---|---|
| `index.html` | Home: hero, What we do (3 punti), Latest Shorts, invito al servizio streamer, pulsante YouTube |
| `streamers.html` | Servizio clip per streamer: 4 passi, cosa ricevi, contatto via email |
| `about.html` | Chi siamo |
| `contact.html` | info@replaylabstudio.com e canale YouTube |
| `privacy.html` | Privacy: niente cookie, niente tracciamento, YouTube solo al clic |
| `404.html` | Pagina non trovata (online carica CSS e link dalla radice, così funziona a qualsiasi indirizzo) |
| `CNAME` | `replaylabstudio.com` (dominio personalizzato per GitHub Pages) |
| `robots.txt`, `sitemap.xml` | Per i motori di ricerca |
| `assets/css/style.css` | Tutto lo stile (mobile first, sfondo scuro, accento verde neon `#3dff8f`) |
| `assets/js/main.js` | Menu mobile + video YouTube caricati solo al clic |
| `assets/img/favicon.svg` | Simbolo del brand (favicon e logo in alto); originale in `../BRAND/logo/` |
| `assets/img/og-image.png` | Immagine di anteprima per i social (1200×630) |
| `BRIEF_SITO.md`, `RICHIESTA_SITO_ANTIGRAVITY.md` | Documenti di lavoro, **non vanno pubblicati** |

La prima versione in italiano è conservata in `../ARCHIVIO/sito-italiano/` (fuori dal sito).

## Aggiungere uno Short in home
In `index.html`, sezione "Latest Shorts", ogni riquadro è così:

```html
<div class="yt" data-yt-id="" data-yt-title="Short coming soon">
```

1. Metti l'ID del video in `data-yt-id` (da `youtube.com/shorts/AbC123xyz` l'ID è `AbC123xyz`).
2. Scrivi il titolo in `data-yt-title` e nel testo `yt-title`.
3. Togli la riga `<span class="yt-badge">Coming soon</span>` e cambia "Coming soon to the channel".

Prima del clic si vede solo l'anteprima del sito (nessuna richiesta a YouTube); al clic parte il video da youtube-nocookie.com.

## Social
I link a TikTok, Instagram, X e Facebook sono nel footer di ogni pagina, dentro un commento HTML. Quando i profili esistono, togli il commento (e controlla che i nomi utente siano giusti).

## Header e footer
Sono ripetuti uguali in ogni pagina (niente build). Se li cambi, cambiali in tutti i file `.html`.

## Altre lingue, in futuro
Se un giorno servirà l'italiano: copiare le pagine in `it/`, tradurre, mettere `lang="it"`, aggiornare i percorsi verso `../assets/` e aggiungere i link `hreflang` tra le versioni e in `sitemap.xml`.
