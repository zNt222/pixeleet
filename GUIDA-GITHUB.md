# Pubblicare il sito con GitHub

Alla fine il sito sarà online su `https://TUO-UTENTE.github.io/pixel-leet-society/` e si aggiornerà da solo a ogni modifica. Non serve il terminale.

## 1. Prepara il necessario

1. Crea un account su [github.com](https://github.com), se non lo hai.
2. Installa [GitHub Desktop](https://desktop.github.com) e accedi con lo stesso account.
3. Estrai lo zip del progetto in una cartella stabile, per esempio `Documenti/pixel-leet-society`.

Non trascinare i file sul sito di GitHub: la cartella `.github` è nascosta, è facile dimenticarla, e senza quella il sito non si pubblica.

## 2. Carica il progetto

1. In GitHub Desktop: **File > Add local repository** e scegli la cartella `pixel-leet-society`, quella che contiene `package.json`.
2. Ti dirà che non è ancora un repository: clicca **create a repository**.
3. Lascia il nome `pixel-leet-society`. In **Git ignore** lascia **None**, perché il file c'è già. Clicca **Create repository**.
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
| Nome, frase iniziale, email, link social | `lib/site.ts` |
| Giochi | `lib/games.ts` |
| Articoli | cartella `content/posts` |
| Copertine | cartella `public/art` |
| Colori | prime righe di `app/globals.css` |

## 5. Inserisci un tuo gioco da itch.io

1. Su itch.io apri la dashboard del gioco: **More > Distribute > Embed game**.
2. Dal codice che ti dà, copia solo l'indirizzo dentro `src="..."`.
3. In `lib/games.ts` incollalo in `embed.src` del gioco che vuoi sostituire, poi aggiorna titolo, descrizione, copertina, comandi e `itchUrl`.
4. Scegli `mode: "page"` se il gioco deve partire subito, o `mode: "launch"` se vuoi prima la copertina con il pulsante di avvio.

## 6. Dominio personale (facoltativo)

In **Settings > Pages > Custom domain** scrivi il tuo dominio e segui le istruzioni di GitHub per i DNS. Poi rilancia il workflow dalla scheda **Actions**: il sito si adatta da solo al nuovo indirizzo.

## Se qualcosa non va

- **X rossa in Actions.** Aprila e guarda il passaggio in rosso. Se è `configure-pages`, manca il punto 3. Se è `npm run build`, di solito c'è una virgola o una virgoletta di troppo nell'ultimo file modificato.
- **La pagina dà 404.** Controlla che l'indirizzo finisca con il nome del repository e aspetta un paio di minuti dopo la prima pubblicazione.
- **Non vedo la modifica.** Controlla che ci sia la spunta verde, poi ricarica con Ctrl+F5 (Cmd+Shift+R su Mac).
