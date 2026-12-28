---
title: Getting an old PC game to run today
excerpt: The disk is from 1994 and your laptop has no idea what to do with it. Where to begin, without needing to be a technician.
date: 2026-11-15
topic: How-to
poster: "C:\\>_"
posterBackground: "#008a8a"
posterColor: "#ffffff"
---

Your old PC games are closer than you think. Most of what ran under DOS can run on a modern computer, and you do not need to know much to get there. You need the right helper for the game.

## Try the easy way first

Check whether someone already did the work. Shops such as GOG sell many classics prepared for current versions of Windows. For the price of a coffee you may skip everything below.

## Point-and-click adventures: ScummVM

If your game is an adventure from the likes of LucasArts or Sierra, start with [ScummVM](https://www.scummvm.org). It is free and runs on almost anything, phones included. You give it the folder with the original game files, it recognises the game, and you play.

## Everything else from DOS: DOSBox

[DOSBox](https://www.dosbox.com) is a free program that behaves like an old PC. Put the game in a folder, for example `C:\oldgames`, open DOSBox and type:

```
mount c c:\oldgames
c:
dir
```

The last command shows what is inside. Look for a file ending in `.exe` or `.com`, type its name and press Enter.

## Two problems you will probably meet

- **It runs too fast or too slow.** Press Ctrl and F12 to speed it up, Ctrl and F11 to slow it down.
- **There is no sound.** Run the game's setup program, often called `setup` or `install`, and choose Sound Blaster.

Stuck on one? [Write to us](../../contact/). There is a good chance one of us has been there.
