/** Desktop icons, redrawn with a single thin line on a 32px grid. */
const paths = {
  folder: "M3.5 8.5v17h25v-14h-14l-2-3h-9zM3.5 14.5h25",
  joystick: "M4.5 21.5h23v6h-23zM16 21V11M16 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M20.500 24.500h3M9.500 21.500v-2h4v2",
  book: "M16 8.500c-3-2.500-7.500-3-12.500-3v18c5 0 9.500.5 12.500 3 3-2.500 7.500-3 12.500-3v-18c-5 0-9.500.5-12.500 3zM16 8.500v18",
  print: "M8.500 11.500v-7h15v7M8.500 22.500h-5v-11h25v11h-5M8.500 18.500h15v9h-15z",
  computer: "M5.500 4.500h21v16h-21zM8.500 7.500h15v10h-15zM3.500 23.500h25v4h-25zM22.500 25.500h3M11.500 20.500v3M20.500 20.500v3",
  letter: "M3.500 7.500h25v18h-25zM3.500 7.500l12.500 10 12.500-10M3.500 25.500l9-9.500M28.500 25.500l-9-9.500",
  note: "M7.500 3.500h12l6 6v19h-18zM19.500 3.500v6h6M11.500 14.500h10M11.500 18.500h10M11.500 22.500h6",
  prompt: "M3.500 5.500h25v21h-25zM3.500 10.500h25M7.500 15l3.500 2.500L7.500 20M13.500 20.500h5",
  hazard: "M16 4.500l12.500 22h-25zM16 12.500v7M16 22v1.500",
  globe: "M16 4a12 12 0 1 0 0 24 12 12 0 0 0 0-24M4 16h24M16 4c-8 7-8 17 0 24M16 4c8 7 8 17 0 24",
  power: "M16 4v12M10 7.500a10 10 0 1 0 12 0",
  pause: "M11.500 8v16M20.500 8v16",
  play: "M11 7.500v17l13-8.500z",
  spark: "M16 3.500l3 9.500 9.500 3-9.500 3-3 9.500-3-9.500-9.500-3 9.500-3z",
  expand: "M5.500 12v-6.500H12M20 5.500h6.500V12M26.500 20v6.500H20M12 26.500H5.500V20",
  tv: "M4.500 10.500h23v16h-23zM7.500 13.500h13v10h-13zM11 4l5 6.500L21 4M24 14.500v1M24 18.500v1M8.500 26.500v2M23.500 26.500v2",
  camera: "M8 5.500h16a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-15a3 3 0 0 1 3-3zM16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10M22.500 9v1",
  video: "M4.500 7.500h23v17h-23zM13.500 12v8l6.500-4z",
  words: "M3.500 5.500h15v13h-9l-4 4v-4h-2zM18.500 12.500h10v11h-2v4l-4-4h-9v-5M7.500 15l3.500-7 3.500 7M9 12.500h4",
  disk: "M4.500 4.500h20l3 3v20h-23zM9.500 4.500v8h12v-8M8.500 27.500v-10h15v10M17.500 6.500v4",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-8" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden className={`shrink-0 ${className}`}>
      <path d={paths[name]} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
