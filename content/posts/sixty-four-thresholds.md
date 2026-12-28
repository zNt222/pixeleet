---
title: Sixty-four thresholds
excerpt: A dither pattern is a small grid of numbers that decides which pixels get to be light. Here is why we build whole games around one.
date: 2026-12-14
topic: Pixel art
featured: true
cover: /art/thresholds.png
coverAlt: A sphere lit from the upper left, shaded with a dithered pattern in four greens
---

Every image on this site is made with four colours. The soft light around the door, the moon over the ferry, the glow under the roots: none of them contain a gradient. They only behave as if they do.

The trick is ordered dithering, and it is older than most of us. You take a small grid, eight by eight, and fill it with sixty-four thresholds. You lay that grid over the picture like tiles on a floor. For each pixel you ask one question: is the light here stronger than the number underneath? If so, the pixel is lit. If not, it stays dark.

That is the entire technique. The eye does the rest.

## The order matters

The numbers in the grid are not random. They are arranged so that neighbours are as different as possible, which keeps lit pixels from clumping together. As a surface brightens, single dots appear, then more between them, then a clean checkerboard, then the reverse. Light arrives in a sequence, and you can learn to read it.

In code, the decision fits on one line:

```
const lit = brightness > bayer[(y % 8) * 8 + (x % 8)];
```

## Why we keep it visible

Modern engines hide dithering. It is used to smooth out banding, and if you notice it, something has gone wrong. We do the opposite. We make the pixels large enough that the pattern becomes a texture, closer to an engraving than a photograph.

It also makes decisions for us. With four colours you cannot rescue a weak composition with a nice shade of blue. The shapes have to work. The light has to come from somewhere. When a scene fails, it fails early and obviously, which is the kindest thing a tool can do.

## Try it once

Take any image you like. Reduce it to a hundred and sixty pixels wide. Pick two colours. Run the line above over every pixel and look at what survives.

Usually it is the thing you liked about the picture in the first place.
