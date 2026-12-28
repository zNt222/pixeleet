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
  /** The cover: its colour, the colour of its letters, and one for the drawing (components/manual.tsx). */
  book: { background: string; color: string; accent: string };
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
    book: { background: "#e8313a", color: "#fff", accent: "#c0c0c0" },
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
    book: { background: "#5a3fd0", color: "#fff", accent: "#7cff6b" },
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
    book: { background: "#0f7a43", color: "#fff", accent: "#ffe01b" },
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
    book: { background: "#c4c8d2", color: "#000", accent: "#ff6ac1" },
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
    book: { background: "#ff7a1a", color: "#000", accent: "#ff7a1a" },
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
    book: { background: "#1b2fbf", color: "#fff", accent: "#5f9bff" },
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
    book: { background: "#8f7bff", color: "#000", accent: "#5a3fd0" },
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
    book: { background: "#ff6ac1", color: "#000", accent: "#46d3e8" },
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
    book: { background: "#46b7f0", color: "#000", accent: "#ff5b49" },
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
    book: { background: "#15151c", color: "#fff", accent: "#e8313a" },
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
    book: { background: "#008080", color: "#fff", accent: "#ffe01b" },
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
    book: { background: "#ffe01b", color: "#000", accent: "#7cff6b" },
    bios: "none",
    power: 1,
    site: "https://www.scummvm.org/",
    link: "https://www.scummvm.org/games/",
    install: { windows: winget("ScummVM.ScummVM"), mac: brew("scummvm-app"), linux: flatpak("org.scummvm.ScummVM"), android: play("org.scummvm.scummvm") },
  },
];

export const guideWords: Record<Lang, GuideWords> = { en, it, es, zh, ja, ru };
