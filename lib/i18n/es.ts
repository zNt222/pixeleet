import type { Dict } from "@/lib/i18n/en";

export const es: Dict = {
  nav: { home: "Inicio", games: "Nuestros juegos", guides: "Guías", tv: "YouTube", about: "Quiénes somos", contact: "Contacto" },
  ui: {
    language: "Idioma", start: "Inicio", play: "Jugar a", surprise: "Sorpréndeme", off: "Apagar",
    off1: "Ahora puede apagar", off2: "el equipo.", off3: "O haz clic para seguir jugando",
    minimize: "Minimizar al escritorio", maximize: "Maximizar la ventana", restore: "Restaurar la ventana", close: "Cerrar la ventana",
    full: "Pantalla completa", pause: "Pausar el fondo", resume: "Reanudar el fondo", command: "Comando",
    instagram: "Síguenos en Instagram", youtube: "Suscríbete en YouTube",
  },
  land: {
    tagline: "Gamers desde principios de los noventa. Seguimos jugando, y nos encanta compartir lo que sabemos.",
    enter: "Entra en la Society", help: "Escribe un nombre y pulsa Intro:", bad: "Comando o nombre de archivo incorrecto. Escribe help.",
    opening: "Abriendo", welcome: "Hola de nuevo.", popup: "Tú lo has pedido.",
  },
  home: { title: "Lo que sabemos", intro: "Historias, consejos y viejos trucos, por escrito para que no se pierdan.", recent: "Artículos recientes", count: "Artículos" },
  games: {
    title: "Nuestros juegos", now: "Jugar ahora", itch: "Página en itch.io", soon: "Próximamente", loading: "Cargando", launch: "Iniciar juego",
    count: "Juegos", enlarge: "Ampliar imagen", size: "Descarga", controls: "Controles", genre: "Género", characters: "Personajes", languages: "Idiomas",
  },
  tv: {
    title: "Pixeleet TV", intro: "Juegos antiguos, jugados en silencio. Coge uno de la estantería.", ident: "Elige un juego de la estantería",
    shelf: "Juegos en la estantería", watch: "Ver en YouTube", prev: "Canal anterior", next: "Canal siguiente", play: "Play", count: "Vídeos",
  },
  about: {
    title: "Somos gamers, y lo somos desde principios de los noventa",
    p1: "The Pixeleet Society es un colectivo de entusiastas que crecieron entre cartuchos, disquetes y máquinas recreativas, y que nunca lo dejaron. Cambiaron las consolas, las pantallas se hicieron más finas y nosotros seguimos jugando.",
    p2: "Por el camino hemos reunido mucho: historias, atajos, reparaciones, opiniones firmes. Aquí lo compartimos.",
    p3: "No somos programadores. Cuando montamos un juego lo hacemos como jugadores, creando lo que nos habría gustado jugar.",
    link: "Prueba nuestros juegos",
    props: [["Tipo", "Colectivo de gamers"], ["Activos desde", "Principios de los 90"], ["Funciona con", "Entusiasmo"], ["Programadores", "0"]],
    beliefs: [
      ["Primero, jugar", "Hablamos de juegos porque jugamos. Aquí todo empieza con un mando, un ratón o una moneda."],
      ["Pásalo", "Un truco vale más cuando alguien más lo conoce. Si hemos descubierto algo, lo escribimos."],
      ["Puertas abiertas", "No hacía falta estar allí. Haz la pregunta obvia, nosotros también la hicimos."],
      ["Viejo y nuevo", "El pasado no es mejor, solo está más lejos. Nos importan los dos extremos de la estantería."],
    ],
  },
  contact: {
    window: "Mensaje nuevo", title: "Escríbenos", intro: "Una pregunta, un recuerdo, un juego que todos deberíamos probar. Saluda.",
    name: "Nombre", email: "Correo", message: "Mensaje", send: "Enviar mensaje", sending: "Enviando mensaje",
    noName: "Escribe un nombre o un apodo.", noEmail: "Escribe un correo al que podamos responder, como tu@ejemplo.com.", noMessage: "Escribe un mensaje antes de enviarlo.",
    sent: "Mensaje enviado. Te responderemos.", handed: "Tu aplicación de correo debería tener el mensaje listo para enviar. Si no se ha abierto nada, escribe a", failed: "El mensaje no se ha enviado. Inténtalo de nuevo o escribe a",
    find: "Encuéntranos en", notes: { itch: "Nuestros juegos", instagram: "Imágenes y clips", youtube: "Partidas en silencio", discord: "Ven a charlar" },
  },
  post: { all: "Todos los artículos", next: "Siguiente" },
  lang: { window: "Configuración de idioma", title: "Elige un idioma", busy: "Traduciendo" },
  pop: {
    marquee: "*** ENHORABUENA *** has hecho clic en internet *** ENHORABUENA ***", visitor: "¡Visitante 1337!",
    prize: "Como todos los demás. El premio es que estamos todos aquí.", claim: "Reclamar nada",
    warning: "Advertencia", virus: "se ha encontrado en este equipo. No se puede eliminar.", keep: "Conservar",
    ram: "A este equipo le vendría bien más memoria. ¿Descargamos un poco?", ramGo: "Descargar más RAM", ramDone: "0 MB instalados. Aunque parece más rápido.",
    call: "> hola de nuevo\n> 3 amigos en línea\n> te toca, player 2",
    links: "Nuestro rincón de la web", best: "se ve mejor con amigos", made: "hecho por jugadores",
  },
  lost: { window: "Error", title: "Archivo no encontrado", text: "No hay ninguna página en esta dirección. Revisa que esté bien escrita o vuelve a empezar desde Inicio.", go: "Ir a Inicio" },
};
