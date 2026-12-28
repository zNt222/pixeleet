/**
 * The shelf under the television, in order.
 * To add a video, copy a line: `id` is the part after "v=" in its address.
 */
export type System = "PSP" | "GBA" | "PS2" | "PS3";
export type Video = { id: string; title: string; system: System; length: string };

export const videos: Video[] = [
  { id: "FOqKOmKDXkg", title: "Star Wars: The Force Unleashed", system: "PSP", length: "12:05" },
  { id: "VpVJ6g6YTH4", title: "Justice League Heroes", system: "PSP", length: "15:57" },
  { id: "8DfqAjEgcGs", title: "Tony Hawk's Pro Skater 4", system: "GBA", length: "19:57" },
  { id: "LVSfL7QWH84", title: "Virtua Tennis 3", system: "PSP", length: "34:27" },
  { id: "0MrMNpUCQ0U", title: "Army of Two", system: "PSP", length: "14:14" },
  { id: "X0Aq73cT2FY", title: "SD Gundam Force", system: "GBA", length: "7:27" },
  { id: "QymnEtqzQQY", title: "Teenage Mutant Ninja Turtles", system: "GBA", length: "22:18" },
  { id: "TO8FuclUAW0", title: "Echochrome", system: "PSP", length: "16:05" },
  { id: "KsfK6DXgaIc", title: "Dragon Ball: Advanced Adventure", system: "GBA", length: "14:31" },
  { id: "Vn-XsnKy3KM", title: "Gran Turismo 5", system: "PS3", length: "32:38" },
  { id: "tE3JorvHKtk", title: "TMNT: Smash-Up", system: "PS2", length: "32:42" },
  { id: "m7-paTLRFKA", title: "Barbie: 12 Dancing Princesses", system: "GBA", length: "10:15" },
  { id: "5jiR4h7a0CQ", title: "UFC Undisputed 3", system: "PS3", length: "12:01" },
];
