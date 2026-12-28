import type { GuideWords } from "@/lib/guides/en";

export const zh: GuideWords = {
  title: "图书馆",
  intro: "简短的手册，几分钟就能让模拟器在 Windows、macOS、Linux 和 Android 上运行起来。从书架上拿一本吧。",
  shelf: "书架上的手册", index: "目录", count: "手册", all: "图书馆", next: "下一本",
  pdf: "保存为 PDF", copy: "复制", copied: "已复制", os: "你的系统",
  emulator: "模拟器", bios: "BIOS", power: "电脑配置", site: "官方网站",
  biosIs: { none: "不需要", optional: "可选", required: "必需", firmware: "官方固件" },
  powerIs: { 1: "任意", 2: "较新", 3: "高性能" },
  install: "安装", first: "首次启动", tip: "小提示",
  rule: "使用自己的游戏",
  ruleText: "请使用你从自己拥有的游戏和主机中制作的副本。我们不提供游戏或 BIOS 文件，也不会告诉你去哪里找。",
  how: {
    winget: "从开始菜单打开“终端”，粘贴这一行并按回车。",
    installer: "从官方页面下载 Windows 安装程序并运行。",
    zip: "从官方网站下载 Windows 版本，解压到单独的文件夹，然后打开 {name}。",
    brew: "打开“终端”，粘贴这一行并按回车。需要先安装 Homebrew，可在 brew.sh 获取。",
    app: "从官方页面下载 Mac 版本，解压后把 {name} 移到“应用程序”。",
    allow: "如果 macOS 第一次阻止运行，请打开“系统设置”中的“隐私与安全性”，选择“仍要打开”。",
    flatpak: "在终端粘贴这一行，或在软件中心搜索 {name}。需要 Flatpak 和 Flathub，Steam Deck 和许多发行版已自带。",
    appimage: "从官方页面下载 AppImage，在文件属性中允许作为程序执行，然后打开。",
    play: "从 Google Play 安装 {name}。",
    apk: "从官方网站下载 RetroArch 的 APK，打开并在 Android 询问时确认。Google Play 上的版本已经过时。",
    core: "在 RetroArch 中打开 Online Updater，再进入 Core Downloader，选择 {value}。",
    none: "没有 Android 官方版本。请警惕冒用其名称的应用。",
  },
  guides: {
    retroarch: {
      about: "一个程序就能玩九十年代中期以前的几乎所有游戏。它是一个框架：每台主机对应一个叫做“核心”的小模块，可以在程序里下载。",
      first: ["打开 Online Updater，再进入 Core Downloader。NES 选 Nestopia，SNES 选 Snes9x，Mega Drive 和 Master System 选 Genesis Plus GX。", "选择 Load Content，找到游戏，再选刚下载的核心。", "游戏很多时，用 Import Content 扫描文件夹，会自动按主机分类。"],
      tip: "在电脑上，游戏中按 F1 打开菜单，可以即时存档、调整画面和设置手柄。",
    },
    "game-boy-advance": {
      about: "轻巧、精确，旧笔记本也能流畅运行。支持 Game Boy、Game Boy Color 和 Game Boy Advance。",
      first: ["把游戏拖进窗口，或使用 File 里的 Load ROM。", "在 Tools 的 Settings 中设置按键或手柄。", "像在主机上一样，在游戏里存档。"],
      tip: "按住 Tab 可以快进。存档是游戏旁边的一个 .sav 小文件，复制它就能换电脑继续玩。",
    },
    "nintendo-64": {
      about: "它追求准确，所以无需调整画面和声音就很正常。需要支持 Vulkan 的显卡，近十年的电脑大多可以。",
      first: ["打开 Settings 并设置手柄，这里摇杆很重要。", "在 Load 菜单的 Nintendo 64 下加载游戏。", "如果运行缓慢，在 Settings 的 Video 中降低分辨率。"],
      tip: "ares 还支持许多其他主机。在 Android 上，这些游戏可以用更轻便的 RetroArch 运行。",
    },
    playstation: {
      about: "重温初代 PlayStation 最简单的方法，还可以让画面更清晰。",
      first: ["按照设置向导操作，先指定存放 BIOS 的文件夹，再指定游戏文件夹。", "连接手柄，让程序自动分配按键。", "在列表中双击一个游戏。"],
      tip: "在 Settings 的 Graphics 中提高内部分辨率，画面会更干净。PGXP 能让著名的抖动多边形稳定下来。",
    },
    dreamcast: {
      about: "支持 Dreamcast，以及由它衍生的街机基板 Naomi 和 Atomiswave。",
      first: ["在 Settings 中添加游戏文件夹。", "在 Controls 中检查手柄是否已分配。", "从列表中选择一个游戏。"],
      tip: "许多游戏不需要 BIOS 就能启动。如果某个游戏不行，把自己主机的 BIOS 放进 data 文件夹。",
    },
    "playstation-2": {
      about: "二十多年的积累，大量游戏运行良好。在 Android 上请找 ARMSX2，它就源自这个项目。",
      first: ["按照设置向导操作，选择从你的 PS2 提取的 BIOS。", "添加游戏文件夹。原版光盘可以用 DVD 光驱复制成 ISO。", "连接手柄，从列表中打开游戏。"],
      tip: "先用原始分辨率，再在 Settings 的 Graphics 中逐步提高。较重的游戏可以单独设置：右键点击游戏，选择 Properties。",
    },
    "gamecube-wii": {
      about: "一个程序同时支持 GameCube 和 Wii，历史比许多用户的年龄还长。不需要寻找 BIOS。",
      first: ["打开 Config，再进入 Paths，添加游戏文件夹。", "在 Controllers 中，GameCube 选标准手柄，Wii 选模拟的 Wii 遥控器。", "双击一个游戏。"],
      tip: "真正的 Wii 遥控器可以通过蓝牙使用。如果某个特效第一次出现时卡顿，那是程序在准备，之后就好了。",
    },
    "nintendo-ds": {
      about: "一个窗口里两块屏幕，用鼠标或手指代替触控笔。",
      first: ["选择 File，再选 Open ROM。", "在 Config 的 Input and hotkeys 中设置按键。", "在 View 菜单中排列两块屏幕。"],
      tip: "游戏可以直接启动。只有原版菜单和少数特殊情况才需要你自己 DS 的 BIOS 和固件。",
    },
    psp: {
      about: "几乎什么设备都能运行，包括手机，而且 PSP 游戏的画面比主机上更好。",
      first: ["打开程序，进入存放游戏的文件夹。", "点一下游戏即可开始。在手机上，按键会显示在屏幕上。", "在 Settings 的 Graphics 中提高渲染分辨率，保持流畅即可。"],
      tip: "存档在 PSP/SAVEDATA 文件夹里，与主机相同，所以可以把自己的存档带过来。",
    },
    "playstation-3": {
      about: "书架上最难对付的主机。需要强劲的处理器、支持 Vulkan 的显卡和 16 GB 内存。请先查看官网的兼容列表。",
      first: ["从 PlayStation 官网下载固件：{link}。文件名是 PS3UPDAT.PUP。", "在 RPCS3 中选择 File，再选 Install Firmware，打开该文件。", "从 File 菜单添加游戏，然后启动。"],
      tip: "每个游戏第一次启动都比较久，因为要为你的电脑转换所有内容。之后会快很多。",
    },
    "ms-dos": {
      about: "窗口里的一台 1993 年的电脑，连声卡和慢速度都有。适合所有用软盘发行的游戏。",
      first: ["把游戏放进一个文件夹，例如 `C:\\Games\\KEEN`。", "打开 DOSBox，输入 `mount c` 加上游戏文件夹的路径，然后输入 `c:`。", "用 `cd KEEN` 进入，用 `dir` 查看文件，再输入以 EXE 结尾的文件名。"],
      tip: "Alt 加回车切换全屏，Ctrl 加 F10 释放鼠标。在 Android 上，DOSBox-Pure 可以直接打开 zip 格式的游戏。",
    },
    "point-and-click": {
      about: "《猴岛》《疯狂时代》《断剑》。ScummVM 代替原来的程序，使用你自己那份游戏的文件。",
      first: ["把游戏文件从光盘、软盘或数字版复制到一个文件夹。", "选择 Add Game 并选中该文件夹，ScummVM 会识别游戏。", "点击 Start。"],
      tip: "手边没有游戏？有几部经典作品已由作者免费发布，可以在官网下载：{link}",
    },
  },
};
