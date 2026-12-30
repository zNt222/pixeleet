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
 * `full: true` gives the game the whole screen, without the window around it.
 * It needs mode "launch": browsers only go full screen after a press.
 * Leave `embed` out and the game is listed as coming soon.
 * Texts can be one string, or one per language with English as the fallback.
 */
export type Game = {
  slug: string;
  title: string;
  description: Text;
  /** A second paragraph: what there is to do. */
  more?: Text;
  /** The article about it: the name of its file in /content/blog. */
  post?: string;
  genre?: Text;
  controls?: Text;
  characters?: Text;
  languages?: string;
  /** Shown before playing, so nobody downloads a big game by accident. */
  size?: string;
  cover: { src: string; alt: string };
  /** The colours of its cabinet: the body, and the edges and sign. */
  cabinet?: { body: string; trim: string };
  shots?: { src: string; alt: string; width: number; height: number }[];
  itchUrl?: string;
  /** How a phone holds the game when it opens from the Home Screen. Left out, both ways. */
  hold?: "portrait" | "landscape";
  embed?: { src: string; mode: "page" | "launch"; ratio: number; full?: boolean };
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
    more: {
      en: "Nine survivors, each with a weapon and a habit of their own, and three maps that open one after the other: hold out ten minutes on the Glass Plain to reach the Dead City, and then the Crater. The coins you pick up unlock whoever is still missing.",
      it: "Nove sopravvissuti, ognuno con la sua arma e le sue manie, e tre mappe che si aprono una dopo l'altra: resisti dieci minuti nella Piana di Vetro per arrivare alla Città Morta, e poi al Cratere. Con le monete raccolte sblocchi chi manca ancora.",
      es: "Nueve supervivientes, cada uno con su arma y sus manías, y tres mapas que se abren uno tras otro: aguanta diez minutos en la Llanura de Cristal para llegar a la Ciudad Muerta, y después al Cráter. Con las monedas desbloqueas a quienes faltan.",
      zh: "九名幸存者，各有各的武器和脾气；三张地图依次开放：在玻璃平原坚持十分钟，就能进入死城，然后是陨石坑。收集的金币可以解锁其余角色。",
      ja: "9人の生存者は、それぞれ武器もクセも違います。3つのマップは順番に開放。ガラスの平原で10分耐えれば死の街へ、その先はクレーターへ。集めたコインで残りの仲間を解放しましょう。",
      ru: "Девять выживших, у каждого свое оружие и свои причуды, и три карты, которые открываются по очереди: продержитесь десять минут на Стеклянной равнине, чтобы попасть в Мертвый город, а затем в Кратер. За монеты открываются остальные герои.",
    },
    post: "scorie",
    genre: { en: "Survival action", it: "Azione, sopravvivenza", es: "Acción y supervivencia", zh: "生存动作", ja: "サバイバルアクション", ru: "Экшен на выживание" },
    controls: { en: "One finger is enough", it: "Basta un dito", es: "Basta con un dedo", zh: "一根手指就够", ja: "指一本でOK", ru: "Хватит одного пальца" },
    characters: "9",
    languages: "IT, EN, ES, 中文",
    cabinet: { body: "#b93a12", trim: "#7cff6b" },
    size: "10 MB",
    cover: {
      src: "/games/scorie-cover.jpg",
      alt: "[SCOR(i)E]: a man with sunglasses and a chain faces the horde at sunset, ruined city behind him",
    },
    shots: [
      { src: "/games/scorie-1.jpg", alt: "A survivor and two dachshunds fighting raiders and rats across cracked desert ground", width: 476, height: 852 },
      { src: "/games/scorie-2.jpg", alt: "Character selection: Franco, Cugino, Jims, Tiziano, Diego and four more still locked", width: 477, height: 851 },
    ],
    itchUrl: "https://thepixeleetsociety.itch.io/scorie",
    hold: "portrait",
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
    more: {
      en: "Build the writers' room, the casting office and the studio, hire tired authors and fake-smiling talents, then choose between two proposals, one worse than the other. There are over a hundred mishaps, twelve hands-on challenges and a producer who says there is no money.",
      it: "Costruisci stanza autori, casting e studio, assumi autori con le occhiaie e talent dal sorriso falso, poi scegli tra due proposte, una peggio dell'altra. Ci sono più di cento imprevisti, dodici prove da giocare in prima persona e un produttore che ripete che non ci sono soldi.",
      es: "Construye la sala de guionistas, el casting y el plató, contrata autores con ojeras y talentos de sonrisa falsa, y elige entre dos propuestas, a cual peor. Hay más de cien imprevistos, doce pruebas que juegas tú y un productor que repite que no hay dinero.",
      zh: "建造编剧室、选角室和演播厅，雇用顶着黑眼圈的编剧和假笑的艺人，再从两个一个比一个糟的提案里挑一个。游戏里有一百多种突发状况、十二种亲自上手的挑战，还有一位总说没钱的制片人。",
      ja: "作家部屋、キャスティング室、スタジオを建て、目の下にクマのある作家と作り笑いのタレントを雇い、どちらもひどい2つの企画から1つを選びます。100を超えるトラブル、自分で挑む12種類のミニゲーム、そして「金がない」が口ぐせのプロデューサーが待っています。",
      ru: "Постройте комнату авторов, кастинг и студию, наймите уставших сценаристов и звезд с фальшивой улыбкой, а потом выберите одну из двух идей, одна хуже другой. Больше сотни происшествий, двенадцать испытаний, которые вы проходите сами, и продюсер, который твердит, что денег нет.",
    },
    post: "mecojo-production",
    cabinet: { body: "#2b4a9b", trim: "#ffcf4a" },
    genre: { en: "Management", it: "Gestionale", es: "Gestión", zh: "经营模拟", ja: "経営シミュレーション", ru: "Стратегия, менеджмент" },
    languages: "IT",
    size: "2 MB",
    cover: { src: "/games/mecojo.jpg", alt: "MECOJO PRODUCTION: ten odd pixel characters in front of a television studio" },
    itchUrl: "https://thepixeleetsociety.itch.io/mecojo-production",
    shots: [
      { src: "/games/mecojo-1.jpg", alt: "The warehouse by day, with its rooms, plants and red carpet", width: 1280, height: 720 },
      { src: "/games/mecojo-2.jpg", alt: "The company at night, while a quiz show is being made", width: 1280, height: 720 },
      { src: "/games/mecojo-3.jpg", alt: "A mishap: the technicians have found a corridor that was not there yesterday", width: 1280, height: 720 },
    ],
    embed: { src: "/play/mecojo/index.html", mode: "page", ratio: 16 / 9 },
  },
  {
    slug: "cat-tower-climb",
    title: "Cat Tower Climb",
    description: {
      en: "One kitten, one scratching tower with no top. Jump from shelf to shelf above the city, collect coins, and try not to look down.",
      it: "Un gattino e un tiragraffi che non finisce mai. Salta di mensola in mensola sopra la città, raccogli monete e cerca di non guardare giù.",
      es: "Un gatito y un rascador que no se acaba nunca. Salta de balda en balda sobre la ciudad, recoge monedas e intenta no mirar abajo.",
      zh: "一只小猫，一座没有顶的猫爬架。在城市上空一层一层往上跳，收集金币，尽量别往下看。",
      ja: "子ねこ一匹と、てっぺんのないキャットタワー。街の上で棚から棚へ飛び移り、コインを集め、下を見ないように。",
      ru: "Один котёнок и когтеточка, у которой нет верха. Прыгайте с полки на полку над городом, собирайте монеты и старайтесь не смотреть вниз.",
    },
    more: {
      en: "Blue shelves slide, the thin ones break, and the pink ones have a spring that throws you upwards. Along the way you find a shield, a coin magnet, a double jump and slow motion. Coins buy six kittens and 28 things to put on them: a rubber duck for a hat, a banana peel, nerd glasses, a jetpack. None of it helps you climb. All of it is necessary. There is a new challenge every day.",
      it: "Le mensole blu scorrono, quelle sottili si rompono e quelle rosa hanno una molla che ti lancia in alto. Lungo la salita trovi lo scudo, la calamita per le monete, il doppio salto e il rallentatore. Con le monete compri sei gattini e 28 cose da mettergli addosso: una paperella come cappello, una buccia di banana, gli occhiali da nerd, un jetpack. Niente di tutto questo aiuta a salire. È tutto indispensabile. E ogni giorno c'è una sfida nuova.",
      es: "Las baldas azules se deslizan, las finas se rompen y las rosas tienen un muelle que te lanza hacia arriba. Por el camino encuentras un escudo, un imán de monedas, el doble salto y la cámara lenta. Con las monedas compras seis gatitos y 28 cosas que ponerles: un pato de goma de sombrero, una piel de plátano, gafas de empollón, un jetpack. Nada de eso ayuda a subir. Todo es imprescindible. Y cada día hay un reto nuevo.",
      zh: "蓝色搁板会滑动，薄的会断，粉色的带弹簧，能把你弹上去。一路上能捡到护盾、金币磁铁、二段跳和慢动作。金币可以换六只小猫和 28 件装扮：当帽子的橡皮鸭、香蕉皮、书呆子眼镜、喷气背包。没有一样能帮你爬得更高，但样样都不能少。每天还有新的挑战。",
      ja: "青い棚は動き、薄い棚は壊れ、ピンクの棚はバネで上へ飛ばしてくれます。途中にはシールド、コイン磁石、二段ジャンプ、スローモーション。コインで買えるのは子ねこ6匹と着せ替え28種。帽子がわりのアヒル、バナナの皮、ガリ勉メガネ、ジェットパック。登る役には立ちません。でも全部必要です。毎日新しいチャレンジもあります。",
      ru: "Синие полки ездят, тонкие ломаются, а розовые с пружиной подбрасывают вверх. По пути попадаются щит, магнит для монет, двойной прыжок и замедление. На монеты можно купить шесть котят и 28 вещей для них: резиновую утку вместо шляпы, банановую кожуру, очки ботаника, реактивный ранец. Подниматься это не помогает. Но без этого никак. И каждый день новое испытание.",
    },
    cabinet: { body: "#0d6fd6", trim: "#a9ec3a" },
    genre: { en: "Platformer", it: "Platform", es: "Plataformas", zh: "平台跳跃", ja: "プラットフォーム", ru: "Платформер" },
    controls: { en: "One finger, or mouse and keyboard", it: "Un dito, oppure mouse e tastiera", es: "Un dedo, o ratón y teclado", zh: "一根手指，或鼠标和键盘", ja: "指1本、またはマウスとキーボード", ru: "Один палец либо мышь и клавиатура" },
    languages: "IT, EN, ES, 日本語, RU",
    size: "12 MB",
    cover: { src: "/games/cat-tower-climb.jpg", alt: "Cat Tower Climb: three kittens on their scratching posts under the title" },
    itchUrl: "https://thepixeleetsociety.itch.io/cat-tower-climb",
    shots: [
      { src: "/games/cat-tower-climb-1.jpg", alt: "The kitten landing at 1081 points, with moving, thin and spring shelves around", width: 508, height: 1100 },
      { src: "/games/cat-tower-climb-2.jpg", alt: "The shield, a green bubble around the kitten", width: 508, height: 1100 },
      { src: "/games/cat-tower-climb-3.jpg", alt: "The shop: a rubber duck and nerd glasses on the kitten", width: 508, height: 1100 },
      { src: "/games/cat-tower-climb-4.jpg", alt: "The six kittens in the shop", width: 508, height: 1100 },
      { src: "/games/cat-tower-climb-5.jpg", alt: "The title screen, with the daily challenge", width: 508, height: 1100 },
    ],
    hold: "portrait",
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
    more: {
      en: "Guards and cameras show their field of view on the ground: stay out of it, get close to the signal and take out your handheld. At the end of the level the power goes, the visor comes down and somebody very small is waiting for you. The second level moves to a hypermarket, trolleys included.",
      it: "Guardie e telecamere mostrano a terra il loro campo visivo: restane fuori, avvicinati al segnale e tira fuori il palmare. A fine livello salta la corrente, cala il visore e c'è qualcuno di molto piccolo che ti aspetta. Il secondo livello si sposta in un ipermercato, carrelli compresi.",
      es: "Guardias y cámaras muestran en el suelo su campo de visión: no entres en él, acércate a la señal y saca tu dispositivo. Al final del nivel se va la luz, baja el visor y alguien muy pequeño te espera. El segundo nivel se traslada a un hipermercado, carritos incluidos.",
      zh: "守卫和摄像头的视野会显示在地面上：避开它们，靠近信号，掏出掌上设备。关卡结束时电力中断，目镜落下，有个非常小的家伙在等你。第二关则来到一家大卖场，购物车也能用。",
      ja: "警備員とカメラの視界は地面に表示されます。そこを避け、信号に近づき、端末を取り出しましょう。レベルの終わりに停電し、バイザーが下り、とても小さな誰かが待っています。2つ目のレベルの舞台は大型スーパー。カートも使えます。",
      ru: "Поле зрения охранников и камер видно на земле: не попадайте в него, подойдите к сигналу и достаньте карманный компьютер. В конце уровня гаснет свет, опускается визор, и вас ждет кто-то очень маленький. Второй уровень переносится в гипермаркет, вместе с тележками.",
    },
    post: "nighthack",
    cover: { src: "/games/nighthack.jpg", alt: "NIGHThack: the title drawn in letters and symbols, over a city at night" },
    cabinet: { body: "#1b1c26", trim: "#e8a04c" },
    genre: { en: "Hacking, exploration", it: "Hacking, esplorazione", es: "Hacking y exploración", zh: "黑客、探索", ja: "ハッキング、探索", ru: "Хакинг, исследование" },
    size: "50 MB",
    shots: [
      { src: "/games/nighthack-1.jpg", alt: "The hypermarket car park, level two: grab a trolley or talk to Signor Aldo", width: 960, height: 540 },
      { src: "/games/nighthack-2.jpg", alt: "The title dissolving into the city, with the Data Tower in the middle", width: 960, height: 540 },
    ],
    hold: "landscape",
    embed: { src: "/play/nighthack/index.html", mode: "launch", ratio: 16 / 9, full: true },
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
    more: {
      en: "You defend La Borchia with beer taps, amplifiers, keg launchers and a Tesla guitar, against soldiers who arrive on foot, then on sidecars, then on dinosaurs. When the pub has become a fortress you march: twenty levels, new troops to unlock, motorbikes included, and a song of ours setting the beat.",
      it: "Difendi La Borchia con spillatrici, amplificatori, lanciafusti e una Chitarra Tesla, contro soldati che arrivano a piedi, poi in sidecar, poi sui dinosauri. Quando il pub è diventato una fortezza si marcia: venti livelli, truppe da sbloccare, moto comprese, e una nostra canzone a dare il tempo.",
      es: "Defiendes La Borchia con grifos de cerveza, amplificadores, lanzabarriles y una guitarra Tesla, contra soldados que llegan a pie, luego en sidecar y luego en dinosaurio. Cuando el pub ya es una fortaleza, se marcha: veinte niveles, tropas por desbloquear, motos incluidas, y una canción nuestra marcando el ritmo.",
      zh: "用啤酒机、音箱、酒桶发射器和特斯拉吉他守卫 La Borchia，敌人先是步行，然后坐挎斗摩托，最后骑着恐龙来。酒吧变成堡垒后就该出征了：二十个关卡、包括摩托车在内的可解锁部队，还有一首我们自己的歌打着节拍。",
      ja: "ビールサーバー、アンプ、樽ランチャー、テスラギターで La Borchia を守ります。敵は徒歩で、次はサイドカーで、やがて恐竜に乗って到来。パブが要塞になったら進軍です。20レベル、バイクも含む解放できる部隊、そしてリズムを刻むのは私たちの曲。",
      ru: "Вы защищаете La Borchia пивными кранами, усилителями, кегометами и гитарой Теслы от солдат, которые приходят пешком, потом приезжают на мотоциклах с коляской, потом верхом на динозаврах. Когда паб становится крепостью, начинается поход: двадцать уровней, новые отряды, в том числе на мотоциклах, и наша песня, задающая ритм.",
    },
    post: "rising-of-the-qg",
    cabinet: { body: "#4a1f6b", trim: "#ffb620" },
    genre: { en: "Tower defense, action", it: "Tower defense, azione", es: "Tower defense, acción", zh: "塔防、动作", ja: "タワーディフェンス、アクション", ru: "Tower defense, экшен" },
    languages: "IT",
    size: "4 MB",
    cover: { src: "/games/rising-of-the-qg.jpg", alt: "RISING of the QG: an army of long-haired metalheads faces rows of soldiers in black at sunset" },
    shots: [
      { src: "/games/rising-of-the-qg-1.jpg", alt: "The road to the pub, lined with towers", width: 720, height: 1280 },
      { src: "/games/rising-of-the-qg-2.jpg", alt: "Dinosaurs reach the first bend while the towers fire", width: 720, height: 1280 },
      { src: "/games/rising-of-the-qg-3.jpg", alt: "The mothership hangs over the last wave", width: 720, height: 1280 },
      { src: "/games/rising-of-the-qg-4.jpg", alt: "The metalheads pour out of the pub", width: 720, height: 1280 },
      { src: "/games/rising-of-the-qg-5.jpg", alt: "The motorbikes ride down the road", width: 720, height: 1280 },
      { src: "/games/rising-of-the-qg-6.jpg", alt: "Level twenty, the fortress of the Regime", width: 720, height: 1280 },
    ],
    hold: "portrait",
    embed: { src: "/play/rising-of-the-qg/index.html", mode: "page", ratio: 9 / 16 },
  },
  {
    slug: "airsoft-arena",
    title: "Airsoft Arena",
    description: {
      en: "Five against five, or everyone against everyone. Choose your replica and your camo, then take the field in rounds.",
      it: "Cinque contro cinque, o tutti contro tutti. Scegli replica e mimetica e scendi in campo a round.",
      es: "Cinco contra cinco, o todos contra todos. Elige réplica y camuflaje y sal al campo por rondas.",
      zh: "五对五，或者全员混战。选好你的仿真枪和迷彩，按回合上场。",
      ja: "5対5、または全員が敵。エアガンと迷彩を選び、ラウンド制でフィールドへ。",
      ru: "Пять на пять или каждый сам за себя. Выберите привод и камуфляж и выходите на поле по раундам.",
    },
    more: {
      en: "Four fields to learn, from the Woods to the Temple, at the time of day you like. Missions earn you tokens for the armoury and the outfit room, and the Community playground is there for when you just want to look around. Teammates and opponents are simulated, so you can play alone.",
      it: "Quattro campi da imparare, dal Bosco al Tempio, all'ora del giorno che preferisci. Con le missioni guadagni gettoni per armeria e outfit, e il Community playground è lì per quando vuoi solo guardarti intorno. Compagni e avversari sono simulati, quindi puoi giocare da solo.",
      es: "Cuatro campos que aprender, del Bosque al Templo, a la hora del día que prefieras. Las misiones dan fichas para la armería y la ropa, y el Community playground está ahí para cuando solo quieras pasear. Compañeros y rivales son simulados, así que puedes jugar solo.",
      zh: "四张地图等你熟悉，从树林到神庙，时间由你选。完成任务可获得代币，用于军械库和服装；只想逛逛时，还有 Community playground。队友和对手都是模拟的，可以独自游玩。",
      ja: "森から神殿まで4つのフィールドを、好きな時間帯で。ミッションで得たトークンは武器庫と衣装に使えます。ただ歩き回りたいときは Community playground へ。味方も敵もシミュレーションなので、一人で遊べます。",
      ru: "Четыре поля, от Леса до Храма, в любое время суток. За задания дают жетоны для оружейной и гардероба, а Community playground ждет тех, кто хочет просто осмотреться. Союзники и противники управляются компьютером, так что можно играть одному.",
    },
    post: "airsoft-arena",
    cabinet: { body: "#3c4a2c", trim: "#ff7a1a" },
    genre: { en: "Tactical, 5 against 5", it: "Tattico, 5 contro 5", es: "Táctico, 5 contra 5", zh: "战术，5 对 5", ja: "タクティカル、5対5", ru: "Тактика, 5 на 5" },
    languages: "IT",
    size: "72 MB",
    cover: { src: "/games/airsoft-arena.jpg", alt: "Airsoft Arena: players in masks and camouflage lined up in a warehouse" },
    itchUrl: "https://thepixeleetsociety.itch.io/airsoft-arena",
    shots: [
      { src: "/games/airsoft-arena-1.jpg", alt: "Three players crossing the Woods", width: 756, height: 600 },
      { src: "/games/airsoft-arena-2.jpg", alt: "A round in the Woods", width: 756, height: 600 },
      { src: "/games/airsoft-arena-3.jpg", alt: "The lobby, in the warehouse", width: 1134, height: 900 },
    ],
    hold: "landscape",
    embed: { src: "/play/airsoft-arena/index.html", mode: "launch", ratio: 16 / 9 },
  },
  {
    slug: "airchiller",
    title: "airchilleR",
    description: {
      en: "Switch on the front camera, draw an instrument in the air and play it with your hands. A line is a string, a circle is a drum. The pictures never leave your phone. In Italian.",
      it: "Accendi la fotocamera frontale, disegna uno strumento nell'aria e suonalo con le mani. Una linea è una corda, un cerchio è un tamburo. Le immagini restano sul telefono.",
      es: "Enciende la cámara frontal, dibuja un instrumento en el aire y tócalo con las manos. Una línea es una cuerda, un círculo es un tambor. Las imágenes no salen de tu teléfono. En italiano.",
      zh: "打开前置摄像头，在空中画出乐器，再用双手演奏。一条线是琴弦，一个圆是鼓。画面只留在你的手机里。意大利语版。",
      ja: "インカメラをオンにして、空中に楽器を描き、手で演奏しよう。線は弦、円は太鼓。映像はスマホの外に出ません。イタリア語版。",
      ru: "Включите фронтальную камеру, нарисуйте инструмент в воздухе и играйте на нём руками. Линия — это струна, круг — барабан. Изображение не покидает телефон. На итальянском.",
    },
    more: {
      en: "A rectangle becomes a row of keys, a curve a ribbon of sound, a triangle rings like metal. Record a loop, add a clap by clapping your hands, or try the timed challenge. No camera at hand? You can draw and play straight on the screen.",
      it: "Un rettangolo diventa una fila di tasti, una curva un nastro di suono, un triangolo risuona come il metallo. Registra un loop, aggiungi un clap battendo le mani o prova la sfida a tempo. Niente fotocamera? Puoi disegnare e suonare direttamente sullo schermo.",
      es: "Un rectángulo se convierte en teclas, una curva en una cinta de sonido, un triángulo suena a metal. Graba un loop, añade una palmada dando palmas o prueba el reto contrarreloj. ¿Sin cámara? Puedes dibujar y tocar en la pantalla.",
      zh: "矩形变成一排琴键，曲线是一条声音丝带，三角形发出金属声。你可以录制循环，拍手加入掌声，或尝试限时挑战。没有摄像头？直接在屏幕上画和演奏也行。",
      ja: "四角は鍵盤に、曲線は音のリボンに、三角は金属の響きに。ループを録音したり、手をたたいてクラップを加えたり、タイムチャレンジに挑んだり。カメラがなくても、画面に直接描いて演奏できます。",
      ru: "Прямоугольник становится клавишами, кривая — лентой звука, треугольник звенит как металл. Запишите луп, добавьте хлопок, хлопнув в ладоши, или попробуйте испытание на время. Нет камеры? Рисуйте и играйте прямо на экране.",
    },
    cabinet: { body: "#23282b", trim: "#7dffa8" },
    genre: { en: "Music", it: "Musica", es: "Música", zh: "音乐", ja: "音楽", ru: "Музыка" },
    controls: { en: "Hands and camera", it: "Mani e fotocamera", es: "Manos y cámara", zh: "双手和摄像头", ja: "手とカメラ", ru: "Руки и камера" },
    languages: "IT",
    size: "18 MB",
    cover: { src: "/games/airchiller.jpg", alt: "airchilleR: a hand traced in green plucks a string drawn in the air" },
    shots: [
      { src: "/games/airchiller-1.jpg", alt: "Strings, drums and a triangle drawn on the screen, ready to play", width: 508, height: 1100 },
    ],
    hold: "portrait",
    embed: { src: "/play/airchiller/index.html", mode: "page", ratio: 9 / 16 },
  },
];
