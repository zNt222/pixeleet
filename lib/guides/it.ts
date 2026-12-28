import type { GuideWords } from "@/lib/guides/en";

export const it: GuideWords = {
  title: "La biblioteca",
  intro: "Manuali brevi per far partire un emulatore in pochi minuti, su Windows, macOS, Linux e Android. Prendine uno dallo scaffale.",
  shelf: "Manuali sullo scaffale", index: "Indice", count: "Manuali", all: "Biblioteca", next: "Prossimo manuale",
  pdf: "Salva in PDF", copy: "Copia", copied: "Copiato", os: "Il tuo sistema",
  emulator: "Emulatore", bios: "BIOS", power: "Computer", site: "Sito ufficiale",
  biosIs: { none: "Non serve", optional: "Facoltativo", required: "Necessario", firmware: "Firmware ufficiale" },
  powerIs: { 1: "Qualsiasi", 2: "Recente", 3: "Potente" },
  install: "Installazione", first: "Primo avvio", tip: "Buono a sapersi",
  rule: "I tuoi giochi",
  ruleText: "Usa copie fatte da giochi e console che possiedi. Qui non trovi giochi né BIOS, e nemmeno indicazioni su dove cercarli.",
  how: {
    winget: "Apri Terminale dal menu Start, incolla questa riga e premi Invio.",
    installer: "Scarica il programma d'installazione per Windows dalla pagina ufficiale e aprilo.",
    zip: "Scarica la versione Windows dal sito ufficiale, estraila in una cartella tutta sua e apri {name}.",
    brew: "Apri Terminale, incolla questa riga e premi Invio. Serve Homebrew, che trovi su brew.sh.",
    app: "Scarica la versione Mac dalla pagina ufficiale, estraila e sposta {name} in Applicazioni.",
    allow: "Se la prima volta macOS lo blocca, apri Impostazioni di Sistema, poi Privacy e sicurezza, e scegli Apri comunque.",
    flatpak: "Incolla questa riga nel terminale, oppure cerca {name} nel gestore delle app. Serve Flatpak con Flathub, già presente su Steam Deck e molte distribuzioni.",
    appimage: "Scarica l'AppImage dalla pagina ufficiale, permettine l'esecuzione dalle proprietà del file, poi aprila.",
    play: "Installa {name} da Google Play.",
    apk: "Scarica l'APK di RetroArch dal sito ufficiale, aprilo e conferma quando Android lo chiede. La versione su Google Play è datata.",
    core: "In RetroArch apri Online Updater, poi Core Downloader, e scegli {value}.",
    none: "Non esiste una versione ufficiale per Android. Diffida delle app che ne usano il nome.",
  },
  guides: {
    retroarch: {
      about: "Un solo programma per quasi tutto quello che è uscito fino a metà anni Novanta. È una cornice: ogni console è un piccolo modulo, detto core, che si scarica da dentro.",
      first: ["Apri Online Updater, poi Core Downloader. Prendi Nestopia per NES, Snes9x per SNES, Genesis Plus GX per Mega Drive e Master System.", "Scegli Load Content, trova il gioco e seleziona il core appena scaricato.", "Se hai tanti giochi, usa Import Content per analizzare la cartella: li divide per console."],
      tip: "Su computer, F1 apre il menu durante la partita. Da lì salvi lo stato, cambi l'immagine e configuri il controller.",
    },
    "game-boy-advance": {
      about: "Leggero, preciso e a suo agio anche sui vecchi portatili. Fa girare Game Boy, Game Boy Color e Game Boy Advance.",
      first: ["Trascina un gioco nella finestra, oppure usa File, poi Load ROM.", "Imposta i tasti o il controller in Tools, poi Settings.", "Salva dall'interno del gioco, come faresti sulla console."],
      tip: "Tieni premuto Tab per accelerare le parti lente. Il salvataggio è un piccolo file .sav accanto al gioco: copialo per passare a un altro computer.",
    },
    "nintendo-64": {
      about: "Punta alla precisione, quindi i giochi si vedono e si sentono bene senza regolazioni. Vuole una scheda grafica con Vulkan, cioè quasi tutti i computer degli ultimi dieci anni.",
      first: ["Apri Settings e assegna il controller. Qui la levetta analogica conta.", "Carica un gioco dal menu Load, alla voce Nintendo 64.", "Se va lento, abbassa la risoluzione in Settings, alla voce Video."],
      tip: "ares copre anche molte altre console. Su Android gli stessi giochi girano in RetroArch, che è più leggero.",
    },
    playstation: {
      about: "Il modo più semplice per tornare alla prima PlayStation, con una grafica più nitida se la vuoi.",
      first: ["Segui la procedura guidata. Indica la cartella con il tuo BIOS, poi quella con i giochi.", "Collega un controller e lascia che assegni i tasti.", "Fai doppio clic su un gioco dell'elenco."],
      tip: "In Settings, Graphics, alza la risoluzione interna per ripulire l'immagine. PGXP tiene fermi i famosi poligoni ballerini.",
    },
    dreamcast: {
      about: "Dreamcast e le schede arcade nate da lì, Naomi e Atomiswave.",
      first: ["In Settings aggiungi la cartella con i tuoi giochi.", "In Controls controlla che il pad sia assegnato.", "Scegli un gioco dalla griglia."],
      tip: "Molti giochi partono senza BIOS. Se uno non parte, aggiungi alla cartella data il BIOS della tua console.",
    },
    "playstation-2": {
      about: "Vent'anni di lavoro e una lista enorme di giochi che girano bene. Su Android il nome da cercare è ARMSX2, nato proprio da qui.",
      first: ["Segui la procedura guidata e scegli il BIOS ricavato dalla tua PS2.", "Aggiungi la cartella con i giochi. Un disco originale si copia in ISO con un lettore DVD.", "Collega il controller, poi apri un gioco dall'elenco."],
      tip: "Parti dalla risoluzione nativa e sali un gradino alla volta in Settings, Graphics. I giochi pesanti possono avere impostazioni proprie: tasto destro sul gioco, poi Properties.",
    },
    "gamecube-wii": {
      about: "GameCube e Wii in un solo programma, più vecchio di molti di quelli che lo usano. Nessun BIOS da cercare.",
      first: ["Apri Config, poi Paths, e aggiungi la cartella con i giochi.", "In Controllers scegli un controller standard per GameCube, o un Wii Remote emulato per Wii.", "Fai doppio clic su un gioco."],
      tip: "Un vero Wii Remote funziona via Bluetooth. Se il gioco scatta la prima volta che compare un effetto, lo sta preparando: poi passa.",
    },
    "nintendo-ds": {
      about: "Due schermi in una finestra, con il mouse o il dito al posto dello stilo.",
      first: ["Scegli File, poi Open ROM.", "Imposta i tasti in Config, poi Input and hotkeys.", "Disponi i due schermi dal menu View."],
      tip: "I giochi partono da soli. BIOS e firmware del tuo DS servono solo per il menu originale e per pochi casi particolari.",
    },
    psp: {
      about: "Gira quasi ovunque, telefoni compresi, e i giochi PSP si vedono meglio che sulla console.",
      first: ["Aprilo e raggiungi la cartella con i tuoi giochi.", "Tocca un gioco per avviarlo. Sul telefono i comandi compaiono sullo schermo.", "In Settings, Graphics, alza la risoluzione finché resta fluido."],
      tip: "I salvataggi stanno nella cartella PSP/SAVEDATA, come sulla console, quindi puoi portarti dietro i tuoi.",
    },
    "playstation-3": {
      about: "La console più difficile dello scaffale. Servono un processore potente, una scheda grafica con Vulkan e 16 GB di memoria. Prima controlla la lista di compatibilità sul sito.",
      first: ["Scarica il firmware dal sito PlayStation: {link}. Il file si chiama PS3UPDAT.PUP.", "In RPCS3 scegli File, poi Install Firmware, e apri quel file.", "Aggiungi i giochi dal menu File, poi avviane uno."],
      tip: "Il primo avvio di ogni gioco è lungo, perché tutto va tradotto per il tuo computer. I successivi sono più rapidi.",
    },
    "ms-dos": {
      about: "Un PC del 1993 in una finestra, con la sua scheda audio e la sua lentezza. Va bene per tutto quello che usciva su floppy.",
      first: ["Metti il gioco in una cartella, per esempio `C:\\Games\\KEEN`.", "Apri DOSBox e scrivi `mount c` seguito dal percorso della cartella dei giochi, poi `c:`.", "Entra con `cd KEEN`, elenca i file con `dir` e scrivi il nome di quello che finisce in EXE."],
      tip: "Alt e Invio passano a schermo intero, Ctrl e F10 liberano il mouse. Su Android, DOSBox-Pure apre direttamente un gioco zippato.",
    },
    "point-and-click": {
      about: "Monkey Island, Day of the Tentacle, Broken Sword. ScummVM sostituisce il programma originale e usa i file della tua copia.",
      first: ["Copia i file del gioco dal CD, dai floppy o dall'edizione digitale in una cartella.", "Scegli Add Game e seleziona quella cartella. ScummVM riconosce il gioco.", "Premi Start."],
      tip: "Non hai giochi a portata di mano? Alcuni classici sono stati resi gratuiti dagli autori, e il sito ufficiale li offre: {link}",
    },
  },
};
