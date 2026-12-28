import type { GuideWords } from "@/lib/guides/en";

export const es: GuideWords = {
  title: "La biblioteca",
  intro: "Manuales breves para poner en marcha un emulador en pocos minutos, en Windows, macOS, Linux y Android. Coge uno de la estantería.",
  shelf: "Manuales en la estantería", index: "Índice", count: "Manuales", all: "Biblioteca", next: "Siguiente manual",
  pdf: "Guardar en PDF", copy: "Copiar", copied: "Copiado", os: "Tu sistema",
  emulator: "Emulador", bios: "BIOS", power: "Ordenador", site: "Sitio oficial",
  biosIs: { none: "No hace falta", optional: "Opcional", required: "Necesaria", firmware: "Firmware oficial" },
  powerIs: { 1: "Cualquiera", 2: "Reciente", 3: "Potente" },
  install: "Instalación", first: "Primer arranque", tip: "Conviene saber",
  rule: "Tus propios juegos",
  ruleText: "Usa copias hechas de juegos y consolas que tengas. Aquí no hay juegos ni BIOS, ni indicaciones de dónde buscarlos.",
  how: {
    winget: "Abre Terminal desde el menú Inicio, pega esta línea y pulsa Intro.",
    installer: "Descarga el instalador para Windows desde la página oficial y ábrelo.",
    zip: "Descarga la versión para Windows del sitio oficial, descomprímela en su propia carpeta y abre {name}.",
    brew: "Abre Terminal, pega esta línea y pulsa Intro. Necesita Homebrew, que está en brew.sh.",
    app: "Descarga la versión para Mac desde la página oficial, descomprímela y mueve {name} a Aplicaciones.",
    allow: "Si macOS lo bloquea la primera vez, abre Ajustes del Sistema, luego Privacidad y seguridad, y elige Abrir igualmente.",
    flatpak: "Pega esta línea en el terminal, o busca {name} en tu tienda de aplicaciones. Necesita Flatpak con Flathub, que ya viene en Steam Deck y muchas distribuciones.",
    appimage: "Descarga el AppImage desde la página oficial, permite su ejecución en las propiedades del archivo y ábrelo.",
    play: "Instala {name} desde Google Play.",
    apk: "Descarga el APK de RetroArch del sitio oficial, ábrelo y confirma cuando Android lo pida. La versión de Google Play está anticuada.",
    core: "En RetroArch abre Online Updater, luego Core Downloader, y elige {value}.",
    none: "No hay versión oficial para Android. Desconfía de las aplicaciones que usan su nombre.",
  },
  guides: {
    retroarch: {
      about: "Un solo programa para casi todo lo que salió hasta mediados de los noventa. Es un marco: cada consola es un pequeño módulo, llamado core, que se descarga desde dentro.",
      first: ["Abre Online Updater y luego Core Downloader. Elige Nestopia para NES, Snes9x para SNES y Genesis Plus GX para Mega Drive y Master System.", "Elige Load Content, busca el juego y selecciona el core que acabas de descargar.", "Si tienes muchos juegos, usa Import Content para analizar la carpeta: los ordena por consola."],
      tip: "En un ordenador, F1 abre el menú durante la partida. Ahí guardas el estado, cambias la imagen y configuras el mando.",
    },
    "game-boy-advance": {
      about: "Ligero, preciso y cómodo hasta en portátiles viejos. Funciona con Game Boy, Game Boy Color y Game Boy Advance.",
      first: ["Arrastra un juego a la ventana, o usa File y luego Load ROM.", "Configura las teclas o el mando en Tools, luego Settings.", "Guarda desde el propio juego, como harías en la consola."],
      tip: "Mantén pulsado Tab para acelerar las partes lentas. La partida es un pequeño archivo .sav junto al juego: cópialo para cambiar de ordenador.",
    },
    "nintendo-64": {
      about: "Busca la precisión, así que los juegos se ven y suenan bien sin ajustes. Pide una tarjeta gráfica con Vulkan, es decir, casi cualquier ordenador de los últimos diez años.",
      first: ["Abre Settings y asigna el mando. Aquí la palanca analógica importa.", "Carga un juego desde el menú Load, en Nintendo 64.", "Si va lento, baja la resolución en Settings, en el apartado Video."],
      tip: "ares cubre también muchas otras consolas. En Android los mismos juegos funcionan en RetroArch, que es más ligero.",
    },
    playstation: {
      about: "La forma más fácil de volver a la primera PlayStation, con gráficos más nítidos si los quieres.",
      first: ["Sigue el asistente. Indica la carpeta con tu BIOS y luego la de tus juegos.", "Conecta un mando y deja que asigne los botones.", "Haz doble clic en un juego de la lista."],
      tip: "En Settings, Graphics, sube la resolución interna para limpiar la imagen. PGXP calma los famosos polígonos temblorosos.",
    },
    dreamcast: {
      about: "Dreamcast y las placas recreativas que nacieron de ella, Naomi y Atomiswave.",
      first: ["En Settings, añade la carpeta con tus juegos.", "En Controls, comprueba que el mando está asignado.", "Elige un juego de la cuadrícula."],
      tip: "Muchos juegos arrancan sin BIOS. Si alguno no lo hace, añade la BIOS de tu consola a la carpeta data.",
    },
    "playstation-2": {
      about: "Veinte años de trabajo y una lista enorme de juegos que van bien. En Android el nombre que debes buscar es ARMSX2, que nació de aquí.",
      first: ["Sigue el asistente y elige la BIOS sacada de tu PS2.", "Añade la carpeta con tus juegos. Un disco original se copia a ISO con una unidad de DVD.", "Conecta el mando y abre un juego de la lista."],
      tip: "Empieza con la resolución nativa y sube poco a poco en Settings, Graphics. Los juegos pesados pueden tener ajustes propios: clic derecho en el juego y luego Properties.",
    },
    "gamecube-wii": {
      about: "GameCube y Wii en un solo programa, más viejo que mucha de la gente que lo usa. No hay que buscar ninguna BIOS.",
      first: ["Abre Config, luego Paths, y añade la carpeta con tus juegos.", "En Controllers elige un mando estándar para GameCube, o un Wii Remote emulado para Wii.", "Haz doble clic en un juego."],
      tip: "Un Wii Remote de verdad funciona por Bluetooth. Si el juego da tirones la primera vez que aparece un efecto, lo está preparando, y se pasa.",
    },
    "nintendo-ds": {
      about: "Dos pantallas en una ventana, con el ratón o el dedo en lugar del lápiz.",
      first: ["Elige File y luego Open ROM.", "Configura las teclas en Config, luego Input and hotkeys.", "Coloca las dos pantallas desde el menú View."],
      tip: "Los juegos arrancan solos. La BIOS y el firmware de tu DS solo hacen falta para el menú original y algún caso especial.",
    },
    psp: {
      about: "Funciona en casi todo, teléfonos incluidos, y los juegos de PSP se ven mejor que en la consola.",
      first: ["Ábrelo y ve a la carpeta con tus juegos.", "Toca un juego para empezar. En el teléfono los controles aparecen en pantalla.", "En Settings, Graphics, sube la resolución mientras siga fluido."],
      tip: "Las partidas están en la carpeta PSP/SAVEDATA, igual que en la consola, así que puedes traer las tuyas.",
    },
    "playstation-3": {
      about: "La consola más difícil de la estantería. Necesita un procesador potente, una gráfica con Vulkan y 16 GB de memoria. Mira antes la lista de compatibilidad del sitio.",
      first: ["Descarga el firmware del sitio de PlayStation: {link}. El archivo se llama PS3UPDAT.PUP.", "En RPCS3 elige File, luego Install Firmware, y abre ese archivo.", "Añade tus juegos desde el menú File y arranca uno."],
      tip: "El primer arranque de cada juego tarda, porque hay que traducirlo todo para tu ordenador. Los siguientes son más rápidos.",
    },
    "ms-dos": {
      about: "Un PC de 1993 en una ventana, con su tarjeta de sonido y su lentitud. Sirve para todo lo que venía en disquetes.",
      first: ["Pon el juego en una carpeta, por ejemplo `C:\\Games\\KEEN`.", "Abre DOSBox y escribe `mount c` seguido de la ruta de tu carpeta de juegos, y luego `c:`.", "Entra con `cd KEEN`, mira los archivos con `dir` y escribe el nombre del que termina en EXE."],
      tip: "Alt e Intro ponen pantalla completa, Ctrl y F10 liberan el ratón. En Android, DOSBox-Pure abre directamente un juego en zip.",
    },
    "point-and-click": {
      about: "Monkey Island, Day of the Tentacle, Broken Sword. ScummVM sustituye al programa original y usa los archivos de tu copia.",
      first: ["Copia los archivos del juego desde el CD, los disquetes o la edición digital a una carpeta.", "Elige Add Game y selecciona esa carpeta. ScummVM reconoce el juego.", "Pulsa Start."],
      tip: "¿No tienes juegos a mano? Sus autores liberaron algunos clásicos, y el sitio oficial los ofrece gratis: {link}",
    },
  },
};
