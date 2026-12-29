import type { Text } from "@/lib/lang";

/**
 * The games in the arcade on /games, in order. The first cabinet is the one in front.
 * To add one, copy a block and change it. Covers go in /public/games.
 *
 * TWO WAYS TO PLAY INSIDE THE SITE, on phones too
 *
 * 1. The game's own files (what all of these do). Unzip the same zip you upload
 *    to itch.io into /public/play/<slug>/ so that index.html is right there,
 *    then set  src: "/play/<slug>/index.html".
 *    To update a game, replace those files. Anyone can play it, whatever the
 *    visibility of its itch.io page.
 *
 * 2. The itch.io embed. Dashboard > More > Distribute > Embed game, and use the
 *    address inside src="...". Works only while the itch.io page is public.
 *
 * `mode` is "page" to start at once, or "launch" to show a Launch button first.
 * `ratio` is width divided by height on a computer. Phones use the full screen.
 * Leave `embed` out and the game is listed as coming soon.
 * Texts can be one string, or one per language with English as the fallback.
 */
export type Game = {
  slug: string;
  title: string;
  description: Text;
  genre?: Text;
  controls?: Text;
  characters?: Text;
  languages?: string;
  /** Shown before playing, so nobody downloads a big game by accident. */
  size?: string;
  cover: { src: string; alt: string };
  /** The colours of its cabinet: the body, and the edges and sign. */
  cabinet?: { body: string; trim: string };
  shots?: { src: string; alt: string }[];
  itchUrl?: string;
  embed?: { src: string; mode: "page" | "launch"; ratio: number };
};

export const games: Game[] = [
  {
    slug: "scorie",
    title: "[SCOR(i)E]",
    description: {
      en: "The bunker door opens and the wasteland is not empty. Pick who goes out, keep moving while your weapons do the shooting, and build something strong enough to last another minute.",
      it: "La porta del bunker si apre e le terre desolate non sono vuote. Scegli chi esce, resta in movimento mentre le armi sparano da sole e costruisci qualcosa di abbastanza forte da durare un altro minuto.",
      es: "La puerta del búnker se abre y el yermo no está vacío. Elige quién sale, no dejes de moverte mientras tus armas disparan solas y monta algo lo bastante fuerte para aguantar un minuto más.",
      zh: "地堡的门打开了，废土并不空旷。选好谁出去，保持移动，武器会自己开火，再搭出一套足以多撑一分钟的配装。",
      ja: "バンカーの扉が開く。荒野は空っぽではない。誰が出るかを選び、武器が勝手に撃つあいだ動き続け、あと1分生き延びられるだけのビルドを組み上げよう。",
      ru: "Дверь бункера открывается, а пустошь не пуста. Выберите, кто выйдет, двигайтесь, пока оружие стреляет само, и соберите то, с чем можно продержаться ещё минуту.",
    },
    genre: { en: "Survival action", it: "Azione, sopravvivenza", es: "Acción y supervivencia", zh: "生存动作", ja: "サバイバルアクション", ru: "Экшен на выживание" },
    controls: { en: "One finger is enough", it: "Basta un dito", es: "Basta con un dedo", zh: "一根手指就够", ja: "指一本でOK", ru: "Хватит одного пальца" },
    characters: "9",
    languages: "IT, EN, ES, 中文",
    cabinet: { body: "#b93a12", trim: "#7cff6b" },
    size: "9 MB",
    cover: {
      src: "/games/scorie-cover.jpg",
      alt: "[SCOR(i)E]: a man with sunglasses and a chain faces the horde at sunset, ruined city behind him",
    },
    shots: [
      { src: "/games/scorie-1.jpg", alt: "A survivor and two dachshunds fighting raiders and rats across cracked desert ground" },
      { src: "/games/scorie-2.jpg", alt: "Character selection: Franco, Cugino, Jims, Tiziano, Diego and four more still locked" },
    ],
    itchUrl: "https://thepixeleetsociety.itch.io/scorie",
    embed: { src: "/play/scorie/index.html", mode: "page", ratio: 9 / 16 },
  },
  {
    slug: "mecojo",
    title: "MECOJO PRODUCTION",
    description: {
      en: "Run a television production company, with authors, egos and never enough money. Get the show on air, whatever it costs. In Italian.",
      it: "Dirigi una casa di produzione televisiva, tra autori, ego e soldi che non bastano mai. Manda in onda il programma, costi quel che costi.",
      es: "Dirige una productora de televisión, con autores, egos y nunca suficiente dinero. Saca el programa al aire, cueste lo que cueste. En italiano.",
      zh: "经营一家电视制作公司：编剧、自尊心，还有永远不够的钱。不惜一切代价让节目播出。意大利语版。",
      ja: "テレビ制作会社を経営しよう。作家と、エゴと、いつも足りない予算。何としても番組を放送にこぎつけよう。イタリア語版。",
      ru: "Управляйте телевизионной студией: авторы, амбиции и вечная нехватка денег. Выпустите передачу в эфир любой ценой. На итальянском.",
    },
    cabinet: { body: "#2b4a9b", trim: "#ffcf4a" },
    genre: { en: "Management", it: "Gestionale", es: "Gestión", zh: "经营模拟", ja: "経営シミュレーション", ru: "Стратегия, менеджмент" },
    languages: "IT",
    size: "2 MB",
    cover: { src: "/games/mecojo.jpg", alt: "MECOJO PRODUCTION: ten odd pixel characters in front of a television studio" },
    itchUrl: "https://thepixeleetsociety.itch.io/mecojo-production",
    embed: { src: "/play/mecojo/index.html", mode: "page", ratio: 16 / 9 },
  },
  {
    slug: "cat-tower-climb",
    title: "Cat Tower Climb",
    description: {
      en: "One cat, one endless scratching tower. Jump from shelf to shelf, collect coins, and try not to look down.",
      it: "Un gatto e un tiragraffi senza fine. Salta di mensola in mensola, raccogli monete e cerca di non guardare giù.",
      es: "Un gato y un rascador sin fin. Salta de balda en balda, recoge monedas e intenta no mirar abajo.",
      zh: "一只猫，一座没有尽头的猫爬架。一层一层往上跳，收集金币，尽量别往下看。",
      ja: "ねこ一匹と、果てしないキャットタワー。棚から棚へ飛び移り、コインを集め、下を見ないように。",
      ru: "Один кот и бесконечная когтеточка. Прыгайте с полки на полку, собирайте монеты и старайтесь не смотреть вниз.",
    },
    cabinet: { body: "#128a84", trim: "#ff9b3d" },
    genre: { en: "Platformer", it: "Platform", es: "Plataformas", zh: "平台跳跃", ja: "プラットフォーム", ru: "Платформер" },
    size: "11 MB",
    cover: { src: "/games/cat-tower-climb.jpg", alt: "Cat Tower Climb: a ginger cat sitting on a shelf high above the clouds" },
    itchUrl: "https://thepixeleetsociety.itch.io/cat-tower-climb",
    embed: { src: "/play/cat-tower-climb/index.html", mode: "page", ratio: 9 / 16 },
  },
  {
    slug: "nighthack",
    title: "NIGHThack",
    description: {
      en: "A city at night, a black hood, and every Wi-\u2060Fi within reach. Walk the streets, find the terminals, get in.",
      it: "Una città di notte, un cappuccio nero e ogni Wi-\u2060Fi a portata di mano. Gira per le strade, trova i terminali, entra.",
      es: "Una ciudad de noche, una capucha negra y todas las redes Wi-\u2060Fi a tu alcance. Recorre las calles, encuentra los terminales, entra.",
      zh: "夜晚的城市，一顶黑色兜帽，触手可及的每一个 Wi-\u2060Fi。走上街头，找到终端，潜入其中。",
      ja: "夜の街、黒いフード、手の届くすべての Wi-\u2060Fi。通りを歩き、端末を見つけ、入り込め。",
      ru: "Ночной город, чёрный капюшон и каждый Wi-\u2060Fi в пределах досягаемости. Бродите по улицам, ищите терминалы, входите.",
    },
    cover: { src: "/games/nighthack.jpg", alt: "NIGHThack: the title drawn in letters and symbols, over a city at night" },
    cabinet: { body: "#1b1c26", trim: "#e8a04c" },
    genre: { en: "Hacking, exploration", it: "Hacking, esplorazione", es: "Hacking y exploración", zh: "黑客、探索", ja: "ハッキング、探索", ru: "Хакинг, исследование" },
    size: "48 MB",
    embed: { src: "/play/nighthack/index.html", mode: "launch", ratio: 16 / 9 },
  },
  {
    slug: "rising-of-the-qg",
    title: "RISING of the QG",
    description: {
      en: "First you defend the pub, with towers that fire by themselves. Then you lead an army of metalheads against hundreds of soldiers, all the way to their base. In Italian.",
      it: "Prima difendi il pub, con torri che sparano da sole. Poi guidi un esercito di metallari contro centinaia di soldati, fino alla loro base.",
      es: "Primero defiendes el pub, con torres que disparan solas. Luego guías un ejército de metaleros contra cientos de soldados, hasta su base. En italiano.",
      zh: "先用自动开火的炮塔守住酒吧，再率领一支金属党大军迎战数百名士兵，一路杀到他们的基地。意大利语版。",
      ja: "まずは自動で撃つタワーでパブを守る。次はメタラーの軍団を率いて、何百人もの兵士を蹴散らし、敵の基地へ。イタリア語版。",
      ru: "Сначала вы защищаете паб: башни стреляют сами. Потом ведёте армию металлистов против сотен солдат, до самой их базы. На итальянском.",
    },
    cabinet: { body: "#4a1f6b", trim: "#ffb620" },
    genre: { en: "Tower defense, action", it: "Tower defense, azione", es: "Tower defense, acción", zh: "塔防、动作", ja: "タワーディフェンス、アクション", ru: "Tower defense, экшен" },
    languages: "IT",
    size: "5 MB",
    cover: { src: "/games/rising-of-the-qg.jpg", alt: "RISING of the QG: an army of long-haired metalheads faces rows of soldiers in black at sunset" },
    embed: { src: "/play/rising-of-the-qg/index.html", mode: "page", ratio: 9 / 16 },
  },
];
