# Pubblicare il sito con GitHub

Alla fine il sito sarà online su `https://TUO-UTENTE.github.io/pixeleet/` e si aggiornerà da solo a ogni modifica. Non serve il terminale.

## 1. Prepara il necessario

1. Crea un account su [github.com](https://github.com), se non lo hai.
2. Installa [GitHub Desktop](https://desktop.github.com) e accedi con lo stesso account.
3. Estrai lo zip del progetto in una cartella stabile, per esempio `Documenti/pixeleet`.

Non trascinare i file sul sito di GitHub: la cartella `.github` è nascosta, è facile dimenticarla, e senza quella il sito non si pubblica.

## 2. Carica il progetto

1. In GitHub Desktop: **File > Add local repository** e scegli la cartella `pixeleet`, quella che contiene `package.json`.
2. Ti dirà che non è ancora un repository: clicca **create a repository**.
3. Lascia il nome `pixeleet`. In **Git ignore** lascia **None**, perché il file c'è già. Clicca **Create repository**.
4. Se in basso a sinistra vedi dei file in attesa, scrivi `Prima versione` e clicca **Commit to main**.
5. Clicca **Publish repository** in alto e togli la spunta da **Keep this code private**.

Il repository deve essere pubblico: con l'account gratuito, GitHub Pages funziona solo così. Il codice sarà quindi visibile a tutti.

## 3. Accendi GitHub Pages

Si fa una volta sola.

1. Apri il repository su github.com (in GitHub Desktop: **Repository > View on GitHub**).
2. Vai in **Settings > Pages**.
3. Sotto **Build and deployment**, alla voce **Source**, scegli **GitHub Actions**.
4. Vai nella scheda **Actions**, apri **Deploy to GitHub Pages** e clicca **Run workflow**.

Il primo tentativo, partito da solo al punto 2, può risultare fallito con una X rossa. È normale: Pages non era ancora acceso.

Quando compare la spunta verde, l'indirizzo del sito è in **Settings > Pages**.

## 4. Modifica il sito

1. Cambia un file sul computer, con Visual Studio Code o un editor di testo.
2. In GitHub Desktop scrivi due parole su cosa hai cambiato e clicca **Commit to main**.
3. Clicca **Push origin**.

Dopo la spunta verde in **Actions**, la modifica è online. Per ritocchi veloci puoi anche aprire un file su github.com, cliccare la matita e poi **Commit changes**.

| Cosa vuoi cambiare | File |
| --- | --- |
| Email e link social | `lib/site.ts` |
| Testi delle pagine | cartella `lib/i18n`, un file per lingua |
| Video del televisore | `lib/videos.ts` |
| Giochi | `lib/games.ts` |
| Articoli | cartella `content/blog`, traduzioni nelle sottocartelle `it`, `es`, `zh`, `ja`, `ru` |
| Immagini dei giochi | cartella `public/games` |
| Colori | prime righe di `app/globals.css` |

## 5. Aggiungi o aggiorna un gioco

I giochi si aprono in una finestra dentro il sito, a tutto schermo sul telefono.

**Aggiornare [SCOR(i)E]:** estrai il nuovo zip fatto per itch.io e sostituisci `public/play/scorie/index.html`.

**Aggiungere un gioco:**

1. Crea la cartella `public/play/nome-gioco` ed estrai lì dentro lo zip fatto per itch.io: `index.html` deve trovarsi subito dentro.
2. Metti copertina e immagini in `public/games`.
3. Apri `lib/games.ts`, copia il blocco di [SCOR(i)E] sotto l'originale e cambia testi, immagini e `src`.

GitHub non accetta singoli file oltre i 100 MB.

## 6. Dominio personale (facoltativo)

In **Settings > Pages > Custom domain** scrivi il tuo dominio e segui le istruzioni di GitHub per i DNS. Poi rilancia il workflow dalla scheda **Actions**: il sito si adatta da solo al nuovo indirizzo.

## Se qualcosa non va

- **X rossa in Actions.** Aprila e guarda il passaggio in rosso. Se è `configure-pages`, manca il punto 3. Se è `npm run build`, di solito c'è una virgola o una virgoletta di troppo nell'ultimo file modificato.
- **La pagina dà 404.** Controlla che l'indirizzo finisca con il nome del repository e aspetta un paio di minuti dopo la prima pubblicazione.
- **Non vedo la modifica.** Controlla che ci sia la spunta verde, poi ricarica con Ctrl+F5 (Cmd+Shift+R su Mac).
