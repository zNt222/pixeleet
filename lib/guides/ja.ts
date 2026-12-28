import type { GuideWords } from "@/lib/guides/en";

export const ja: GuideWords = {
  title: "ライブラリ",
  intro: "Windows、macOS、Linux、Android で、数分でエミュレーターを動かすための短いマニュアルです。棚から一冊どうぞ。",
  shelf: "棚のマニュアル", index: "目次", count: "マニュアル", all: "ライブラリ", next: "次のマニュアル",
  pdf: "PDF で保存", copy: "コピー", copied: "コピー済み", os: "お使いのシステム",
  emulator: "エミュレーター", bios: "BIOS", power: "パソコン", site: "公式サイト",
  biosIs: { none: "不要", optional: "任意", required: "必要", firmware: "公式ファームウェア" },
  powerIs: { 1: "何でも可", 2: "比較的新しいもの", 3: "高性能" },
  install: "インストール", first: "最初の起動", tip: "豆知識",
  rule: "自分のゲームで",
  ruleText: "自分が持っているゲームと本体から作ったコピーを使ってください。ゲームや BIOS の配布はしていません。入手先の案内もしていません。",
  how: {
    winget: "スタートメニューからターミナルを開き、この行を貼り付けて Enter を押します。",
    installer: "公式ページから Windows 用インストーラーをダウンロードして実行します。",
    zip: "公式サイトから Windows 版をダウンロードし、専用のフォルダーに展開して {name} を開きます。",
    brew: "ターミナルを開き、この行を貼り付けて Enter を押します。brew.sh で入手できる Homebrew が必要です。",
    app: "公式ページから Mac 版をダウンロードして展開し、{name} をアプリケーションに移動します。",
    allow: "初回に macOS がブロックしたら、システム設定の「プライバシーとセキュリティ」で「このまま開く」を選びます。",
    flatpak: "ターミナルにこの行を貼り付けるか、ソフトウェアセンターで {name} を探します。Flatpak と Flathub が必要です。Steam Deck や多くのディストリビューションには最初から入っています。",
    appimage: "公式ページから AppImage をダウンロードし、ファイルのプロパティで実行を許可してから開きます。",
    play: "Google Play から {name} をインストールします。",
    apk: "公式サイトから RetroArch の APK をダウンロードして開き、Android の確認に同意します。Google Play 版は古くなっています。",
    core: "RetroArch で Online Updater、Core Downloader の順に開き、{value} を選びます。",
    none: "Android の公式版はありません。名前をかたるアプリに注意してください。",
  },
  guides: {
    retroarch: {
      about: "90年代半ばまでのほとんどを一つのプログラムで。これは枠組みで、本体ごとの小さなモジュール「コア」を中からダウンロードします。",
      first: ["Online Updater、Core Downloader の順に開きます。NES は Nestopia、SNES は Snes9x、Mega Drive と Master System は Genesis Plus GX を選びます。", "Load Content でゲームを探し、ダウンロードしたコアを選びます。", "ゲームが多いときは Import Content でフォルダーをスキャンすると、本体別に整理されます。"],
      tip: "パソコンではゲーム中に F1 でメニューが開きます。ステートセーブ、画面の調整、コントローラーの設定はそこから。",
    },
    "game-boy-advance": {
      about: "軽くて正確、古いノートパソコンでも快適です。Game Boy、Game Boy Color、Game Boy Advance に対応します。",
      first: ["ゲームをウィンドウにドラッグするか、File から Load ROM を選びます。", "Tools の Settings でキーやコントローラーを設定します。", "本体と同じように、ゲームの中でセーブします。"],
      tip: "Tab を押している間は早送りになります。セーブはゲームの隣にある小さな .sav ファイルで、コピーすれば別のパソコンでも続けられます。",
    },
    "nintendo-64": {
      about: "正確さを重視しているので、調整なしでも映像と音がきちんと出ます。Vulkan 対応のグラフィックスが必要ですが、ここ10年ほどのパソコンならたいてい大丈夫です。",
      first: ["Settings を開いてコントローラーを割り当てます。ここではアナログスティックが大事です。", "Load メニューの Nintendo 64 からゲームを読み込みます。", "動作が重いときは、Settings の Video で解像度を下げます。"],
      tip: "ares はほかの多くの本体にも対応しています。Android では、より軽い RetroArch で同じゲームが動きます。",
    },
    playstation: {
      about: "初代 PlayStation に戻るいちばん簡単な方法です。望むなら画質もくっきりします。",
      first: ["セットアップウィザードに従い、BIOS のフォルダー、次にゲームのフォルダーを指定します。", "コントローラーをつなぎ、ボタンを自動で割り当てます。", "一覧のゲームをダブルクリックします。"],
      tip: "Settings の Graphics で内部解像度を上げると画面がきれいになります。PGXP を使うと、おなじみのポリゴンの揺れが収まります。",
    },
    dreamcast: {
      about: "Dreamcast と、そこから生まれたアーケード基板 Naomi、Atomiswave に対応します。",
      first: ["Settings でゲームのフォルダーを追加します。", "Controls でパッドの割り当てを確認します。", "一覧からゲームを選びます。"],
      tip: "多くのゲームは BIOS なしで起動します。動かないものがあれば、自分の本体の BIOS を data フォルダーに入れてください。",
    },
    "playstation-2": {
      about: "20年以上の積み重ねがあり、快適に動くゲームは膨大です。Android では、ここから生まれた ARMSX2 を探してください。",
      first: ["セットアップウィザードに従い、自分の PS2 から取り出した BIOS を選びます。", "ゲームのフォルダーを追加します。手持ちのディスクは DVD ドライブで ISO にコピーできます。", "コントローラーをつなぎ、一覧からゲームを開きます。"],
      tip: "まずは本来の解像度で始め、Settings の Graphics で一段ずつ上げます。重いゲームは個別に設定できます。右クリックして Properties を選びます。",
    },
    "gamecube-wii": {
      about: "GameCube と Wii を一つのプログラムで。使っている人の多くより年上かもしれません。BIOS は要りません。",
      first: ["Config、Paths の順に開き、ゲームのフォルダーを追加します。", "Controllers で、GameCube は標準コントローラー、Wii はエミュレートした Wii リモコンを選びます。", "ゲームをダブルクリックします。"],
      tip: "本物の Wii リモコンも Bluetooth で使えます。初めて出る効果でカクつくのは準備中だからで、すぐに収まります。",
    },
    "nintendo-ds": {
      about: "一つのウィンドウに二つの画面。タッチペンの代わりにマウスや指を使います。",
      first: ["File から Open ROM を選びます。", "Config の Input and hotkeys でキーを設定します。", "View メニューで二つの画面を並べます。"],
      tip: "ゲームはそのまま起動します。自分の DS の BIOS とファームウェアが必要なのは、元のメニューや一部の特別な場合だけです。",
    },
    psp: {
      about: "スマートフォンを含め、ほとんど何でも動きます。PSP のゲームが本体よりきれいに見えます。",
      first: ["起動して、ゲームのフォルダーへ移動します。", "ゲームをタップすると始まります。スマートフォンでは操作ボタンが画面に出ます。", "Settings の Graphics で、滑らかに動く範囲で解像度を上げます。"],
      tip: "セーブは本体と同じ PSP/SAVEDATA フォルダーにあるので、自分のデータを持ち込めます。",
    },
    "playstation-3": {
      about: "棚の中でいちばんの難物です。強力なプロセッサー、Vulkan 対応のグラフィックス、16 GB のメモリが必要です。先にサイトの互換性リストを確認してください。",
      first: ["PlayStation のサイトからファームウェアをダウンロードします：{link}。ファイル名は PS3UPDAT.PUP です。", "RPCS3 で File、Install Firmware の順に選び、そのファイルを開きます。", "File メニューからゲームを追加し、起動します。"],
      tip: "初回の起動は、すべてをパソコン向けに変換するため時間がかかります。二回目からは速くなります。",
    },
    "ms-dos": {
      about: "ウィンドウの中の1993年のパソコン。サウンドカードも、あの遅さもそのままです。フロッピーで売られていたものなら何でも。",
      first: ["ゲームをフォルダーに入れます。例：`C:\\Games\\KEEN`", "DOSBox を開き、`mount c` に続けてゲームフォルダーのパスを入力し、次に `c:` と入力します。", "`cd KEEN` で中に入り、`dir` でファイルを表示して、EXE で終わるファイルの名前を入力します。"],
      tip: "Alt と Enter で全画面、Ctrl と F10 でマウスを解放します。Android の DOSBox-Pure は zip のゲームをそのまま開けます。",
    },
    "point-and-click": {
      about: "Monkey Island、Day of the Tentacle、Broken Sword。ScummVM は元のプログラムの代わりになり、手持ちのゲームのファイルを使います。",
      first: ["CD、フロッピー、ダウンロード版からゲームのファイルをフォルダーにコピーします。", "Add Game を選んでそのフォルダーを指定すると、ScummVM がゲームを認識します。", "Start を押します。"],
      tip: "手元にゲームがなくても、作者が無料で公開した名作がいくつか公式サイトにあります：{link}",
    },
  },
};
