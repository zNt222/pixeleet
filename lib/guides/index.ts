import type { Lang } from "@/lib/lang";
import { en, type GuideWords } from "@/lib/guides/en";
import { es } from "@/lib/guides/es";
import { it } from "@/lib/guides/it";
import { ja } from "@/lib/guides/ja";
import { ru } from "@/lib/guides/ru";
import { zh } from "@/lib/guides/zh";

/**
 * The manuals in the library. This file holds what is the same in every
 * language: names, colours, commands and links. The texts are next to it, one
 * file per language.
 *
 * To add a guide, copy a block here, then add its texts under the same slug in
 * en.ts and in the other languages.
 */
export const systems = ["windows", "mac", "linux", "android"] as const;
export type System = (typeof systems)[number];

/**
 * One installation step. `how` picks the sentence (see `how` in en.ts), and
 * `value` is the command to paste, the address to open or the name to choose.
 */
export type Step = {
  how: "winget" | "installer" | "zip" | "brew" | "app" | "allow" | "flatpak" | "appimage" | "play" | "apk" | "core" | "none";
  value?: string;
  /** When the program has another name on this system. */
  name?: string;
};

export type Guide = {
  slug: string;
  /** What you want to play. */
  system: string;
  emulator: string;
  /** The name of the "file" in the reader. */
  file: string;
  /** The book: cover colour, height in the shelf (percent), width compared to the others, and a title broken in lines if it is long. */
  book: { color: string; height: number; width: number; spine?: string };
  bios: "none" | "optional" | "required" | "firmware";
  /** 1: any computer, 2: a recent one, 3: a powerful one. */
  power: 1 | 2 | 3;
  site: string;
  /** Replaces {link} in the texts. */
  link?: string;
  install: Record<System, Step[]>;
};

const RETROARCH = "https://www.retroarch.com/platforms.php";
/** On Android some systems are best served by RetroArch and one of its cores. */
const withCore = (core: string): Step[] => [{ how: "apk", value: RETROARCH }, { how: "core", value: core }];
const play = (id: string): Step[] => [{ how: "play", value: `https://play.google.com/store/apps/details?id=${id}` }];
const brew = (name: string): Step[] => [{ how: "brew", value: `brew install --cask ${name}` }];
const winget = (id: string): Step[] => [{ how: "winget", value: `winget install ${id}` }];
const flatpak = (id: string): Step[] => [{ how: "flatpak", value: `flatpak install flathub ${id}` }];

export const guides: Guide[] = [
  {
    slug: "retroarch",
    system: "NES, SNES, Mega Drive",
    emulator: "RetroArch",
    file: "RETROARCH.PDF",
    book: { color: "#7a1f2b", height: 100, width: 1.25, spine: "NES, SNES,\nMega Drive" },
    bios: "none",
    power: 1,
    site: "https://www.retroarch.com/",
    install: { windows: winget("Libretro.RetroArch"), mac: brew("retroarch-metal"), linux: flatpak("org.libretro.RetroArch"), android: [{ how: "apk", value: RETROARCH }] },
  },
  {
    slug: "game-boy-advance",
    system: "Game Boy, GBA",
    emulator: "mGBA",
    file: "GBA.PDF",
    book: { color: "#4b3a8c", height: 82, width: 0.9 },
    bios: "none",
    power: 1,
    site: "https://mgba.io/",
    install: { windows: winget("JeffreyPfau.mGBA"), mac: brew("mgba-app"), linux: flatpak("io.mgba.mGBA"), android: withCore("mGBA") },
  },
  {
    slug: "nintendo-64",
    system: "Nintendo 64",
    emulator: "ares",
    file: "N64.PDF",
    book: { color: "#1f6b3a", height: 94, width: 1 },
    bios: "none",
    power: 2,
    site: "https://ares-emu.net/",
    install: { windows: winget("ares-emulator.ares"), mac: brew("ares-emulator"), linux: flatpak("dev.ares.ares"), android: withCore("Mupen64Plus-Next") },
  },
  {
    slug: "playstation",
    system: "PlayStation",
    emulator: "DuckStation",
    file: "PS1.PDF",
    book: { color: "#4a4f57", height: 88, width: 1.1 },
    bios: "required",
    power: 1,
    site: "https://github.com/stenzek/duckstation",
    install: {
      windows: [{ how: "installer", value: "https://github.com/stenzek/duckstation/releases/tag/latest" }],
      mac: [{ how: "app", value: "https://github.com/stenzek/duckstation/releases/tag/latest" }, { how: "allow" }],
      linux: [{ how: "appimage", value: "https://github.com/stenzek/duckstation/releases/tag/latest" }],
      android: play("com.github.stenzek.duckstation"),
    },
  },
  {
    slug: "dreamcast",
    system: "Dreamcast",
    emulator: "Flycast",
    file: "DREAMCAST.PDF",
    book: { color: "#b04a12", height: 78, width: 0.85 },
    bios: "optional",
    power: 2,
    site: "https://github.com/flyinghead/flycast",
    install: {
      windows: [{ how: "zip", value: "https://flyinghead.github.io/flycast-builds/" }],
      mac: brew("flyinghead/flycast/flycast"),
      linux: flatpak("org.flycast.Flycast"),
      android: play("com.flycast.emulator"),
    },
  },
  {
    slug: "playstation-2",
    system: "PlayStation 2",
    emulator: "PCSX2",
    file: "PS2.PDF",
    book: { color: "#16305f", height: 100, width: 1.2 },
    bios: "required",
    power: 2,
    site: "https://pcsx2.net/",
    install: { windows: winget("PCSX2Team.PCSX2"), mac: brew("pcsx2"), linux: flatpak("net.pcsx2.PCSX2"), android: [{ how: "play", value: "https://play.google.com/store/apps/details?id=come.nanodata.armsx2", name: "ARMSX2" }] },
  },
  {
    slug: "gamecube-wii",
    system: "GameCube, Wii",
    emulator: "Dolphin",
    file: "GAMECUBE.PDF",
    book: { color: "#0a6277", height: 90, width: 1.05 },
    bios: "none",
    power: 2,
    site: "https://dolphin-emu.org/",
    install: {
      windows: [{ how: "zip", value: "https://dolphin-emu.org/download/" }],
      mac: brew("dolphin"),
      linux: flatpak("org.DolphinEmu.dolphin-emu"),
      android: play("org.dolphinemu.dolphinemu"),
    },
  },
  {
    slug: "nintendo-ds",
    system: "Nintendo DS",
    emulator: "melonDS",
    file: "NDS.PDF",
    book: { color: "#8a2f63", height: 80, width: 0.85 },
    bios: "optional",
    power: 1,
    site: "https://melonds.kuribo64.net/",
    install: {
      windows: winget("melonDS.melonDS"),
      mac: [{ how: "app", value: "https://melonds.kuribo64.net/downloads.php" }, { how: "allow" }],
      linux: flatpak("net.kuribo64.melonDS"),
      android: play("me.magnum.melonds"),
    },
  },
  {
    slug: "psp",
    system: "PSP",
    emulator: "PPSSPP",
    file: "PSP.PDF",
    book: { color: "#1c5fa8", height: 86, width: 0.9 },
    bios: "none",
    power: 1,
    site: "https://www.ppsspp.org/",
    install: { windows: winget("PPSSPPTeam.PPSSPP"), mac: brew("ppsspp-emulator"), linux: flatpak("org.ppsspp.PPSSPP"), android: play("org.ppsspp.ppsspp") },
  },
  {
    slug: "playstation-3",
    system: "PlayStation 3",
    emulator: "RPCS3",
    file: "PS3.PDF",
    book: { color: "#23232b", height: 98, width: 1.35 },
    bios: "firmware",
    power: 3,
    site: "https://rpcs3.net/",
    link: "https://www.playstation.com/en-gb/support/hardware/ps3/system-software/",
    install: {
      windows: [{ how: "zip", value: "https://rpcs3.net/download" }],
      mac: [{ how: "app", value: "https://rpcs3.net/download" }, { how: "allow" }],
      linux: [{ how: "appimage", value: "https://rpcs3.net/download" }],
      android: [{ how: "none" }],
    },
  },
  {
    slug: "ms-dos",
    system: "MS-DOS",
    emulator: "DOSBox Staging",
    file: "MSDOS.PDF",
    book: { color: "#00665e", height: 92, width: 1.1 },
    bios: "none",
    power: 1,
    site: "https://www.dosbox-staging.org/",
    install: { windows: winget("DOSBoxStaging.DOSBoxStaging"), mac: brew("dosbox-staging-app"), linux: flatpak("io.github.dosbox-staging"), android: withCore("DOSBox-Pure") },
  },
  {
    slug: "point-and-click",
    system: "Point & click",
    emulator: "ScummVM",
    file: "SCUMM.PDF",
    book: { color: "#5e5a14", height: 84, width: 1 },
    bios: "none",
    power: 1,
    site: "https://www.scummvm.org/",
    link: "https://www.scummvm.org/games/",
    install: { windows: winget("ScummVM.ScummVM"), mac: brew("scummvm-app"), linux: flatpak("org.scummvm.ScummVM"), android: play("org.scummvm.scummvm") },
  },
];

export const guideWords: Record<Lang, GuideWords> = { en, it, es, zh, ja, ru };
