# Copy APSOC – Bellocchio Arredamenti (demo AU STUDIO)

> **Istruzioni per Claude Code**
> Lavora su `sito/index.html` in questa cartella.
> 1. **Non toccare grafica, CSS, foto e struttura**: sostituisci solo i testi indicati qui sotto, sezione per sezione (gli id/classi tra parentesi sono quelli già presenti nella pagina).
> 2. Le due sezioni **NUOVE** ("Il problema" e "Dubbi frequenti") vanno create riusando gli stili già esistenti (`section`, `section__head`, card dei servizi), senza aggiungere librerie.
> 3. **Non inventare dati.** Usa solo quello che c'è in questo file. Dove trovi `[DA CONFERMARE]` lascia il testo ma aggiungi un commento HTML `<!-- DA CONFERMARE CON IL CLIENTE -->` subito prima.
> 4. Tono: **dai del tu**, frasi brevi, niente parole vuote tipo "eccellenza", "passione", "a 360 gradi".
> 5. Alla fine: controlla che ci sia **un solo H1**, che tutti i bottoni WhatsApp/telefono funzionino, che su telefono (390px) non ci sia scroll orizzontale, e dimmi l'elenco delle modifiche fatte.

---

## 0. SEO (skill `seo`)

- **`<title>`** (≈58 caratteri):
  `Arredamento su misura a Viterbo · Cucine Armony | Bellocchio`
- **`<meta name="description">`** (≈155 caratteri):
  `Cucine, living e zona notte Made in Italy a Viterbo. Progettiamo, coordiniamo idraulico ed elettricista e montiamo tutto noi. Oltre 700 case arredate.`
- **Open Graph**: stesso titolo e descrizione, immagine `assets/img/hero-cucina-legno.jpg`.
- **JSON-LD** (nel `<head>`):

```json
{
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  "name": "Bellocchio Arredamenti",
  "slogan": "Tutto ciò che ti mancava",
  "url": "https://bellocchioarredamenti.it/",
  "telephone": "+39 328 165 2603",
  "email": "info@bellocchioarredamenti.it",
  "image": "https://bellocchioarredamenti.it/assets/img/hero-cucina-legno.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Via Genova 8/10",
    "postalCode": "01100",
    "addressLocality": "Viterbo",
    "addressRegion": "VT",
    "addressCountry": "IT"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 42.42172, "longitude": 12.11051 },
  "vatID": "IT02410200568",
  "sameAs": ["https://www.instagram.com/bellocchioarredamenti/"]
}
```

- **Alt delle foto** (descrittivi, non "immagine1"): es. `hero-cucina-legno.jpg` → "Cucina Armony con isola in legno nello showroom Bellocchio a Viterbo"; `cabina-armadio.jpg` → "Cabina armadio su misura Tomasella"; `divano.jpeg` → "Divano Bruma in tessuto chiaro nel living". Fai lo stesso per tutte le altre.

---

## A · ATTENZIONE — Hero (`#top`)

Strategia: problema + USP nel titolo (Manuale 1: "Utilizzare il pain point" + "Contenere l'USP").

- **Occhiello** (piccolo, sopra il titolo): `Showroom di arredamento · Viterbo`
- **H1**:
  `Arreda casa a Viterbo senza fare da capocantiere.`
- **Sottotitolo**:
  `Cucine, living e zona notte Made in Italy. Progettiamo con te ogni stanza, parliamo noi con idraulico ed elettricista e montiamo tutto. Tu scegli, al resto pensiamo noi.`
- **Bottone principale (CTA profondo)**: `Prenota la tua consulenza in showroom`
- **Nota sotto il bottone** (chiarezza post-azione, Manuale 5): `Si apre WhatsApp: ci scrivi cosa vuoi rifare e fissiamo insieme giorno e ora.`
- **Bottone secondario**: `Guarda gli ambienti`

### Striscia numeri (`.values`, sostituisce i 3 numeri attuali)
Prove "branco di pecore" (Manuale 4), solo dati reali:
| Numero | Testo |
|---|---|
| `700+` | `case arredate` |
| `5,0 ★` | `su Google, 73 recensioni` |
| `Armony` | `Center a Viterbo, collezioni dal vivo` |
| `100%` | `Made in Italy` |

### 4 punti sotto (`.values`, card)
1. **Un solo referente** — `Dalla prima idea al montaggio parli sempre con le stesse persone.`
2. **Progetto su misura** — `Disegniamo ogni ambiente sulle tue misure e su come vivi la casa.`
3. **Impianti coordinati da noi** — `Idraulico, elettricista e muratore li sentiamo noi: acqua e luce arrivano dove servono.`
4. **Montaggio e smaltimento** — `Installatori professionisti, e a fine lavoro portiamo via imballi e rifiuti.`

---

## P · PROBLEMA — NUOVA sezione (subito dopo `.values`, prima di `#ambienti`)

Strategia: "show, don't tell" + conseguenza del non agire (Manuale 2 e 9). Niente prodotto qui.

- **Etichetta**: `Lo sappiamo bene`
- **H2**: `Il mobile è la parte facile.`
- **Testo**:
  `Il difficile arriva dopo. Le misure prese tre volte. L'idraulico che porta lo scarico dove la cucina non c'è. L'elettricista che chiede "il forno dove va?". Il montatore che arriva, apre gli scatoloni e manca un pezzo.`
  `E tu in mezzo, al telefono con tutti, mentre la casa nuova aspetta.`
- **Frase finale in evidenza** (conseguenza del non agire):
  `Scegliere solo il mobile, e non chi lo segue fino all'ultima vite, è il modo più veloce per pagare due volte.`

---

## S · SOLUZIONE

### Ambienti (`#ambienti`)
- **H2**: `Ogni stanza, pensata su come la vivi`
- **Intro**: `In showroom trovi le collezioni dal vivo e un progettista che ti segue dall'idea al montaggio. Tocchi i materiali prima di decidere, non dopo.`
- **Card** (prima il vantaggio, poi brand e modelli – Manuale 3 "vantaggi prima delle caratteristiche"):
  - **Cucine** · Armony · Prima Cucine — `La stanza dove passi più tempo, progettata centimetro per centimetro. Modelli Yota, Ligna, Etro, Ypsilon e altri, tutti personalizzabili.` → bottone `Progetta la tua cucina`
  - **Divani** · Bruma · LeComfort — `Il posto dove ti siedi la sera deve essere tuo: forme, misure e rivestimenti scelti insieme. Taormina, Capri, Abbraccio, Astor e altri.` → `Scegli il tuo divano`
  - **Tavoli e sedie** · Zamagna — `Tavoli che si allungano quando arrivano gli ospiti e tornano piccoli il giorno dopo. Flame, Hornet, Slide, Twist e altri.` → `Vedi i tavoli`
  - **Letti** · LeComfort — `Dormire bene comincia dal letto giusto. Academy, Allen, Caravaggio, Ipanema e altri.` → `Vedi i letti`
  - **Armadi e cabine** · Tomasella — `Lo spazio che manca sempre, ricavato su misura: armadi, contenitori e cabine, anche con TV integrata.` → `Progetta il tuo armadio`

### Armony (`#armony`)
- **Occhiello**: `Armony Center · Viterbo`
- **H2**: `Le cucine Armony, da vedere e toccare a Viterbo`
- **Testo**: `Siamo Armony Center: in showroom trovi le collezioni con tutte le finiture vere, non solo il catalogo. Apri i cassetti, tocchi i piani, scegli i colori alla luce giusta.`
- `[DA CONFERMARE]` Se il cliente conferma di essere il primo/unico Armony Center della provincia, aggiungi: `Il primo Armony Center della provincia di Viterbo.`
- **Nota sedi**: `Ci trovi in Via Genova 8 e all'Armony Store di Corso Italia 73.`
- **Bottone**: `Progetta la tua cucina Armony`

### Come lavoriamo (`#servizi`) — chiarezza sul post-acquisto (Manuale 3)
- **H2**: `Un solo referente, dall'idea alle chiavi in mano`
- **Intro**: `Ecco cosa succede dal momento in cui ci scrivi:`
- **Step** (sostituisci i 6 attuali):
  1. **Consulenza in showroom** — `Ci racconti la casa e come la vivi. Porta piantina o misure, se le hai.`
  2. **Progetto su misura** — `Disegniamo gli ambienti e ti consigliamo anche colori delle pareti, luci e complementi.`
  3. **Impianti** — `Parliamo noi con idraulico, elettricista e muratore per acqua e luce al posto giusto.`
  4. **Ordine e consegna** — `Ti teniamo aggiornato sui tempi di consegna di ogni pezzo.`
  5. **Montaggio** — `Lo fanno installatori professionisti. A fine lavoro portiamo via imballi e rifiuti.`
  6. **Dopo il montaggio** — `Restiamo il tuo riferimento anche dopo. [DA CONFERMARE] Garanzia post-montaggio da 5 a 15 anni, a seconda del prodotto.`

### Brand (`.brands`)
- **Titolo**: `I brand che trovi in showroom` (lascia i loghi/nomi come sono)

---

## O · OBIEZIONI — NUOVA sezione "Dubbi frequenti" (dopo `.brands`, prima di `#chi-siamo`)

Strategia CPB (Claim → Prove → Vantaggio), dalla più forte alla più debole (Manuale 4). Usa uno stile ad accordion o card semplici.

- **H2**: `Le domande che ci fanno tutti (e le risposte sincere)`

1. **"Un arredamento così costerà troppo?"**
   `Prima di decidere vedi il progetto e il preventivo completo, con tutto dentro: mobili, montaggio, smaltimento. Così confronti il costo vero, non solo il prezzo del mobile. [DA CONFERMARE il dettaglio del preventivo]`
2. **"E se qualcosa va storto?"**
   `Hai un solo referente che risponde di tutto, dal progetto al montaggio. Non ti ritrovi a fare da arbitro tra fornitori diversi. E lo dicono i clienti: 5,0 su Google con 73 recensioni.`
3. **"La casa è ancora in cantiere, è troppo presto?"**
   `È il momento migliore: se progettiamo prima, gli impianti si fanno una volta sola e nel punto giusto.`
4. **"Non sono di Viterbo città."**
   `Arrediamo case in tutta la provincia: oltre 700 finora. Scrivici su WhatsApp e ti diciamo se arriviamo da te.` `[DA CONFERMARE zona servita]`

### Recensioni (prova sociale, dentro questa sezione o subito dopo)
- **H3**: `Cosa dicono le famiglie che abbiamo seguito`
- Inserisci **3 card recensione** copiando **testualmente** 3 recensioni a 5 stelle dalla scheda Google di Bellocchio Arredamenti, con nome e iniziale del cognome. Scegli quelle che parlano di: progetto guidato passo passo, aiuto con i disegni/la piantina, montaggio pulito. **Non riscriverle e non inventarle**: se non riesci a leggerle, lascia 3 card vuote con `<!-- INCOLLARE RECENSIONE GOOGLE -->`.
- Sotto le card: `5,0 ★ · 73 recensioni su Google` (link alla scheda Google).

---

## Chi siamo (`#chi-siamo`)
- **H2**: `Interior design addicted`
- **Testo**: `Bellocchio Arredamenti nasce da oltre dieci anni di esperienza del nostro team nell'arredamento. Studiamo ogni giorno materiali e soluzioni nuove, per proporti solo quello che dura nel tempo.`
  `Il nostro lavoro non finisce quando scegli il mobile: finisce quando entri in casa e tutto è al suo posto.`
- **Citazione**: `"Qualità e servizio sono per noi al primo posto. Con noi avrai una casa unica."`

---

## C · CALL TO ACTION — Showroom e form (`#showroom`)

CTA profondo + urgenza onesta, niente timer finti (Manuale 5 e 9).

- **Occhiello**: `Showroom`
- **H2**: `Vedi la tua casa prima di comprarla`
- **Testo**: `Il modo migliore per scegliere è toccare i materiali. Fissa un appuntamento: troverai un progettista dedicato solo a te, senza attese.`
- **Urgenza (conseguenza del non agire)**: `Stai ristrutturando? Scrivici prima che partano gli impianti: è lì che si risparmia davvero.`
- **Orari**: lascia `Orari in aggiornamento: chiamaci o scrivici su WhatsApp prima di passare.` `[DA CONFERMARE orari]`
- **Form**
  - Titolo: `Raccontaci cosa vuoi rifare`
  - Sottotitolo: `Ti ricontattiamo noi. Se preferisci, il messaggio parte direttamente su WhatsApp.`
  - Bottone 1: `Invia su WhatsApp` — nota sotto: `Si apre WhatsApp con il messaggio già scritto, devi solo premere invia.`
  - Bottone 2: `Invia via email`

### Footer
- Slogan: `Tutto ciò che ti mancava.`
- Aggiungi seconda sede: `Armony Store · Corso Italia 73, Viterbo`

### Barra contatti mobile (`.actionbar`)
- `Chiama` · `WhatsApp` · `Come arrivare`

---

## Fonti usate (dati reali)
- Google Maps: 5,0 ★, 73 recensioni, Via Genova 8, tel. 328 165 2603
- Instagram @bellocchioarredamenti: "+700 case arredate", "Dalla progettazione al montaggio, pensiamo a tutto", Armony Store in Corso Italia 73
- Sito attuale bellocchioarredamenti.it: coordinamento idraulici/elettricisti/muratori, esperienza decennale del team, Armony Center, brand trattati, P.IVA 02410200568
