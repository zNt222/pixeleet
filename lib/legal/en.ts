/** Default texts, to be checked by someone who knows the law. {email} is the address in lib/site.ts. */
export const en = {
  window: "Pixeleet Setup", title: "Welcome", choose: "Choose your language",
  terms: "Terms of use", privacy: "Privacy policy", updated: "Last updated: 31 December 2026",
  accept: "I accept the terms of use and I have read the privacy policy.", need: "Tick the box to continue.", enter: "Enter the site",
  termsText: [
    ["Who we are", "This is the site of The Pixeleet Society, a club of gamers. It is a non-commercial, amateur project. By using it you accept these terms."],
    ["What you can do", "You can read, play and share links freely. Don't try to break the site, get around its protections, or use it for anything unlawful."],
    ["Games", "The games are free and come as they are. They may have bugs, change or disappear, and saved games may be lost. If you are sensitive to flashing lights, take care: some scenes have fast effects."],
    ["Guides and emulators", "The guides are for use with copies made from games and consoles you own. We don't host or link to games or BIOS files. You are responsible for what you install, so download programs only from their official sites."],
    ["Content and trademarks", "Our texts, images and games belong to The Pixeleet Society or to their authors. Names and trademarks of consoles, games and programs belong to their owners, and we are not affiliated with them."],
    ["Links to other sites", "Some links lead to sites we don't control, such as YouTube, Instagram and itch.io. Their own rules apply there."],
    ["Liability", "We take care of what we publish, but we can't promise it is always correct or available. Within the limits of the law, we are not liable for damage resulting from the use of the site. Nothing here limits the rights the law gives you."],
    ["Changes and law", "We may update these terms, and the date above will change. Italian law applies, without affecting the protections of the country you live in."],
  ],
  privacyText: [
    ["Who handles your data", "The Pixeleet Society. For any question or request write to {email}."],
    ["In short", "No accounts, no advertising, no statistics and no profiling. We don't set tracking cookies."],
    ["What stays on your device", "Your browser remembers the language, whether the background is paused, whether you turned pop-ups off, whether you chose dark mode, that you accepted these texts during this visit, and your saved games. This information is needed to make the site work and is not sent to us. You can delete it from your browser settings."],
    ["Game leaderboards", "If you choose to post a score, the nickname, the score, details of the run and the time are saved on Cloudflare, and everyone can see the nickname and score. Do not use your real name. To limit abuse we also keep a code made from your IP address, which changes every day; the address itself is not saved. You can ask us to remove a score."],
    ["When you write to us", "The contact form prepares a message in your email app. If you send it, we receive your name, address and text, and use them only to reply. We keep them for as long as the conversation needs."],
    ["Hosting", "The site is hosted on GitHub Pages. GitHub may record technical data such as the IP address for security reasons, under its own privacy policy, and may process it outside the European Union."],
    ["YouTube and Google", "Videos load only when you start one, in YouTube's privacy-enhanced mode. From then on Google receives technical data such as your IP address. Cat Tower Climb also loads a typeface from Google when you open it."],
    ["Legal basis", "We use the data you send us to answer your request, and technical data for our legitimate interest in keeping the site working and safe."],
    ["Your rights", "You can ask to see, correct or delete your data, to limit its use or to object to it, by writing to {email}. You can also complain to your data protection authority. In Italy it is the Garante per la protezione dei dati personali."],
  ],
};
export type Legal = Omit<typeof en, "termsText" | "privacyText"> & { termsText: string[][]; privacyText: string[][] };
