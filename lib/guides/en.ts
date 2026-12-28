/** `code` between backticks. {name} is the emulator, {value} a choice, {link} the address set in index.ts. */
export const en = {
  title: "The library",
  intro: "Short manuals to get an emulator running in a few minutes, on Windows, macOS, Linux and Android. Take one off the shelf.",
  shelf: "Manuals on the shelf", index: "Index", count: "Manuals", all: "Library", next: "Next manual",
  pdf: "Save as PDF", copy: "Copy", copied: "Copied", os: "Your system",
  emulator: "Emulator", bios: "BIOS", power: "Computer", site: "Official site",
  biosIs: { none: "Not needed", optional: "Optional", required: "Required", firmware: "Official firmware" },
  powerIs: { 1: "Any", 2: "Recent", 3: "Powerful" },
  install: "Install", first: "First start", tip: "Good to know",
  rule: "Your own games",
  ruleText: "Use copies you made from games and consoles you own. We don't host games or BIOS files, and we don't point to them.",
  how: {
    winget: "Open Terminal from the Start menu, paste this line and press Enter.",
    installer: "Download the Windows installer from the official page and run it.",
    zip: "Download the Windows version from the official site, unpack it into a folder of its own and open {name}.",
    brew: "Open Terminal, paste this line and press Enter. It needs Homebrew, which you get from brew.sh.",
    app: "Download the Mac version from the official page, unpack it and move {name} to Applications.",
    allow: "If macOS blocks it the first time, open System Settings, then Privacy & Security, and choose Open Anyway.",
    flatpak: "Paste this line in the terminal, or look for {name} in your software center. It needs Flatpak with Flathub, which Steam Deck and many distributions already have.",
    appimage: "Download the AppImage from the official page, allow it to run as a program in its file properties, then open it.",
    play: "Install {name} from Google Play.",
    apk: "Download the RetroArch APK from the official site, open it and confirm when Android asks. The Google Play version is outdated.",
    core: "In RetroArch open Online Updater, then Core Downloader, and pick {value}.",
    none: "There is no official version for Android. Be wary of apps that borrow its name.",
  },
  guides: {
    retroarch: {
      about: "One program for almost everything up to the mid nineties. It is a frame: each console is a small module, called a core, that you download from inside.",
      first: ["Open Online Updater, then Core Downloader. Pick Nestopia for NES, Snes9x for SNES, Genesis Plus GX for Mega Drive and Master System.", "Choose Load Content, find your game and pick the core you just downloaded.", "With many games, use Import Content to scan the folder. They get sorted by console."],
      tip: "On a computer, F1 opens the menu during a game. That is where you save the state, change the picture and set up the controller.",
    },
    "game-boy-advance": {
      about: "Light, precise and happy on old laptops. It plays Game Boy, Game Boy Color and Game Boy Advance.",
      first: ["Drag a game onto the window, or use File, then Load ROM.", "Set the keys or the controller in Tools, then Settings.", "Save from inside the game, as you would on the console."],
      tip: "Hold Tab to fast forward through the slow parts. Your save is a small .sav file next to the game: copy it to move to another computer.",
    },
    "nintendo-64": {
      about: "It aims at accuracy, so games look and sound right without tuning. It wants a graphics card with Vulkan, which means most computers of the last ten years.",
      first: ["Open Settings and assign the controller. The analog stick matters here.", "Load a game from the Load menu, under Nintendo 64.", "If it runs slowly, lower the resolution in Settings, under Video."],
      tip: "ares covers many other consoles too. On Android the same games run in RetroArch, which is lighter.",
    },
    playstation: {
      about: "The easiest way back to the first PlayStation, with sharper graphics if you want them.",
      first: ["Follow the setup wizard. Point it to the folder with your BIOS, then to the one with your games.", "Connect a controller and let it assign the buttons.", "Double-click a game in the list."],
      tip: "Under Settings, Graphics, raise the internal resolution to clean up the picture. PGXP steadies the famous wobbling polygons.",
    },
    dreamcast: {
      about: "Dreamcast and the arcade boards that came from it, Naomi and Atomiswave.",
      first: ["In Settings, add the folder with your games.", "Under Controls, check that the pad is assigned.", "Choose a game from the grid."],
      tip: "Many games start without a BIOS. If one doesn't, add the BIOS from your own console to the data folder.",
    },
    "playstation-2": {
      about: "Twenty years of work and a huge list of games that run well. On Android the name to look for is ARMSX2, which grew out of it.",
      first: ["Follow the setup wizard and choose the BIOS taken from your PS2.", "Add the folder with your games. An original disc can be copied to an ISO with a DVD drive.", "Connect the controller, then open a game from the list."],
      tip: "Start at native resolution, then go up one step at a time under Settings, Graphics. Heavy games can have settings of their own: right-click the game, then Properties.",
    },
    "gamecube-wii": {
      about: "GameCube and Wii in one program, older than many of the people who use it. No BIOS to look for.",
      first: ["Open Config, then Paths, and add the folder with your games.", "Under Controllers choose a standard controller for GameCube, or an emulated Wii Remote for Wii.", "Double-click a game."],
      tip: "A real Wii Remote works over Bluetooth. If a game stutters the first time you see an effect, it is preparing it, and it passes.",
    },
    "nintendo-ds": {
      about: "Two screens in one window, with the mouse or a finger in place of the stylus.",
      first: ["Choose File, then Open ROM.", "Set the keys under Config, then Input and hotkeys.", "Arrange the two screens from the View menu."],
      tip: "It starts games on its own. The BIOS and firmware of your own DS are only needed for the original menu and a few special cases.",
    },
    psp: {
      about: "It runs on nearly anything, phones included, and makes PSP games look better than they did on the console.",
      first: ["Open it and browse to the folder with your games.", "Tap a game to start. On a phone, the controls appear on the screen.", "In Settings, Graphics, raise the rendering resolution until it stays smooth."],
      tip: "Saves live in the PSP/SAVEDATA folder, the same as on the console, so you can bring yours along.",
    },
    "playstation-3": {
      about: "The hardest console on the shelf. It needs a strong processor, a graphics card with Vulkan and 16 GB of memory. Check the compatibility list on the site first.",
      first: ["Download the firmware from the PlayStation site: {link}. The file is called PS3UPDAT.PUP.", "In RPCS3 choose File, then Install Firmware, and open that file.", "Add your games from the File menu, then start one."],
      tip: "The first start of each game takes a while, because everything has to be translated for your computer. The next ones are quicker.",
    },
    "ms-dos": {
      about: "A PC from 1993 in a window, with its sound card and its slowness. Good for anything that came on floppy disks.",
      first: ["Put the game in a folder, for example `C:\\Games\\KEEN`.", "Open DOSBox and type `mount c` followed by the path of your games folder, then `c:`.", "Go in with `cd KEEN`, list the files with `dir` and type the name of the one that ends in EXE."],
      tip: "Alt and Enter switch to full screen, Ctrl and F10 free the mouse. On Android, DOSBox-Pure opens a zipped game directly.",
    },
    "point-and-click": {
      about: "Monkey Island, Day of the Tentacle, Broken Sword. ScummVM replaces the original program and uses the files of your copy.",
      first: ["Copy the game files from your CD, floppy disks or digital edition into a folder.", "Choose Add Game and select that folder. ScummVM recognizes the game.", "Press Start."],
      tip: "No games at hand? A few classics were released for free by their authors, and the official site offers them: {link}",
    },
  },
};

type Entry = { about: string; first: string[]; tip: string };
export type GuideWords = Omit<typeof en, "guides"> & { guides: Record<string, Entry> };
